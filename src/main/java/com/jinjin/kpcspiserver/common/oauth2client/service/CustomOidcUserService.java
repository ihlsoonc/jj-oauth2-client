package com.jinjin.kpcspiserver.common.oauth2client.service;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.oidc.OidcIdToken;
import org.springframework.security.oauth2.core.oidc.OidcUserInfo;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;

import com.jinjin.kpcspiserver.common.oauth2client.dto.CustomOidcUser;
import com.jinjin.kpcspiserver.common.oauth2client.dto.GoogleResponse;
import com.jinjin.kpcspiserver.common.oauth2client.dto.JinjinResponse;
import com.jinjin.kpcspiserver.common.oauth2client.dto.NaverResponse;
import com.jinjin.kpcspiserver.common.oauth2client.dto.OAuth2Response;
import com.jinjin.kpcspiserver.common.oauth2client.entity.Oauth2UserEntity;
import com.jinjin.kpcspiserver.common.oauth2client.repository.UserEntityRepository;
import com.nimbusds.jwt.SignedJWT;

import java.text.ParseException;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@AllArgsConstructor
@Slf4j  
public class CustomOidcUserService extends OidcUserService {
    private final UserEntityRepository userRepository;


    @Override
    public OidcUser loadUser(OidcUserRequest userRequest) throws OAuth2AuthenticationException {


        String registrationId = userRequest.getClientRegistration().getRegistrationId();
        log.info("\n\n====================== [ CustomOidcUserService 로그] RegistrationId: {}", registrationId);
        log.info("💡 OidcUserRequest {}", userRequest.getClientRegistration());
        logAccessTokenDetails(userRequest);
        logIdTokenDetails(userRequest);
        log.info("💡 OidcUserRequest Additional Parameter Keys: {}", userRequest.getAdditionalParameters().keySet());

        // 부모 메서드 호출 
        try {
            OidcUser oidcUser = super.loadUser(userRequest);
            logOidcUser(oidcUser.getAttributes());
            OAuth2Response oAuth2Response = null;
            if ("jinjin".equals(registrationId)) {
                oAuth2Response = new JinjinResponse(oidcUser.getAttributes());
            } else if ("naver".equals(registrationId)) {
                oAuth2Response = new NaverResponse(oidcUser.getAttributes());
            } else if ("google".equals(registrationId)) {
                oAuth2Response = new GoogleResponse(oidcUser.getAttributes());
            } else {
                log.warn("❌지원하지 않는 OIDC 제공자: {}", registrationId);
                throw new OAuth2AuthenticationException("지원하지 않는 OIDC 제공자: " + registrationId);
            }

            String userid = oAuth2Response.getProvider() + "_" + oAuth2Response.getProviderId();
            Oauth2UserEntity existData = userRepository.findByUserid(userid);
    
            Collection<GrantedAuthority> roles = extractAuthorities(oidcUser);
            if (existData == null) {
                log.info("💡사용자 로그에 신규 등록: {}", userid);
                Oauth2UserEntity userEntity = new Oauth2UserEntity();
                userEntity.setUserid(userid);
                userEntity.setUsername(oAuth2Response.getName());
                userEntity.setEmail(oAuth2Response.getEmail());
                userEntity.setCreatedat(LocalDateTime.now());
                userRepository.save(userEntity);
            } else {
                log.info("💡사용자 로그 수정(email): {}", userid);
                existData.setEmail(oAuth2Response.getEmail());
                existData.setUpdatedat(LocalDateTime.now());
                userRepository.save(existData);
            };
            logCustomOidcUser(oAuth2Response, roles, oidcUser.getIdToken(), oidcUser.getUserInfo());
            return new CustomOidcUser(oAuth2Response, roles, oidcUser.getIdToken(), oidcUser.getUserInfo());
        } catch (OAuth2AuthenticationException e) {
            log.error("❌ OIDC 사용자 정보 로딩 중 인증 예외 발생", e);
            throw e; 
        } catch (Exception e) {
            throw e;
        }
        
    }
    
    private void logOidcUser(Map<String, Object> attributes) {
        // 전체 attributes 로그 출력
        log.info("📩 loaduser OidcUser Attributes :");
    
        attributes.forEach((key, value) -> {
            log.info("- {}: {}", key, value);
        });
    }

    private Collection<GrantedAuthority> extractAuthorities(OidcUser oidcUser) {
        List<String> roles = Optional.ofNullable((List<String>) oidcUser.getAttributes().get("roles"))
                                        .orElse(List.of());

        return roles.stream()
                    .map(role -> new SimpleGrantedAuthority("ROLE_" + role))
                    .collect(Collectors.toList());
    }

    
    private void logCustomOidcUser(OAuth2Response oAuth2Response, Collection<GrantedAuthority> roles, OidcIdToken idToken, OidcUserInfo userInfo) {
        // CustomOidcUser 객체 생성
        CustomOidcUser customOidcUser = new CustomOidcUser(oAuth2Response, roles, idToken, userInfo);

        // CustomOidcUser의 모든 메서드 호출 결과 로그 출력
        log.info("📩 최종 생성된 CustomOidcUser 정보");
        log.info("--Attributes: {}", customOidcUser.getAttributes());
        log.info("--Authorities: {}", customOidcUser.getAuthorities());
        log.info("--Name: {}", customOidcUser.getName());
        log.info("--Username: {}", customOidcUser.getUsername());
        log.info("--Role: {}", customOidcUser.getRoles());
    }

    public void logIdTokenDetails(OidcUserRequest userRequest) {
        String idToken = userRequest.getIdToken().getTokenValue();
        try {
            // ID Token 역시 JWT 형식이므로 같은 방식으로 파싱
            SignedJWT signedJWT = SignedJWT.parse(idToken);

            // Header 출력
            log.info("💡 ID Token Header: {}", signedJWT.getHeader().toJSONObject());

            // Payload (클레임 정보) 출력
            log.info("💡 ID Token Claims: {}", signedJWT.getJWTClaimsSet().toJSONObject());

        } catch (ParseException e) {
            log.error("❌ ID Token 파싱 실패", e);
        }
    }


    public void logAccessTokenDetails(OidcUserRequest userRequest) {
        String accessToken = userRequest.getAccessToken().getTokenValue();

        try {
            // Access Token이 JWT라고 가정 (일반적으로 OAuth2는 JWT 사용)
            SignedJWT signedJWT = SignedJWT.parse(accessToken);

            // Header 출력
            log.info("💡 Access Token Header: {}", signedJWT.getHeader().toJSONObject());

            // Payload (클레임 정보) 출력
            log.info("💡 Access Token Claims: {}", signedJWT.getJWTClaimsSet().toJSONObject());

        } catch (ParseException e) {
            log.error("❌ Access Token 파싱 실패", e);
        }
    }

    
}
