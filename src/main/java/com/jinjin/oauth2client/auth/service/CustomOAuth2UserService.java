package com.jinjin.oauth2client.auth.service;

import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import com.jinjin.oauth2client.auth.model.CustomOAuth2User;
import com.jinjin.oauth2client.oauth2.response.GoogleResponse;
import com.jinjin.oauth2client.oauth2.response.JinjinResponse;
import com.jinjin.oauth2client.oauth2.response.NaverResponse;
import com.jinjin.oauth2client.oauth2.response.OAuth2Response;
import com.jinjin.oauth2client.user.entity.UserEntity;
import com.jinjin.oauth2client.user.repository.UserEntityRepository;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
 
import java.time.LocalDateTime;
import java.util.Map;

// OAuth2(UserInfo Endpoint) 로그인 처리
// Provider에서 받은 사용자 정보 → 내부 사용자 모델로 변환
// OIDC가 아닌 일반 OAuth2 (예: Naver, Kakao)

@Service
@AllArgsConstructor
@Slf4j  

public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    private final UserEntityRepository userRepository;

    @Override
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {

        String registrationId = userRequest.getClientRegistration().getRegistrationId();
        log.info("\n\n====================== [ CustomOAuth2UserService 로그] 💡 RegistrationId: {}", registrationId);
        log.info("💡 OAuth2UserRequest {}",userRequest.getClientRegistration());
        log.info("💡 OAuth2UserRequest [Access Token] {}", userRequest.getAccessToken().getTokenValue());
        log.info("💡 OAuth2UserRequest [Access Token Scopes] {}", userRequest.getAccessToken().getScopes());
        log.info("💡 OAuth2UserRequest Additional Parameters: {}", userRequest.getAdditionalParameters());

        try {
            // 부모 메서드 호출 
            OAuth2User oAuth2User = super.loadUser(userRequest);
            logAttributes(oAuth2User.getAttributes());

            OAuth2Response oAuth2Response = null;
            if ("jinjin".equals(registrationId)) {
                oAuth2Response = new JinjinResponse(oAuth2User.getAttributes());
            } else if ("naver".equals(registrationId)) {
                oAuth2Response = new NaverResponse(oAuth2User.getAttributes());
            } else if ("google".equals(registrationId)) {
                oAuth2Response = new GoogleResponse(oAuth2User.getAttributes());
            } else {
                log.warn("❌지원하지 않는 OAuth2 제공자: {}", registrationId);
                return null;
            }

            String userid = oAuth2Response.getProvider() + "_" + oAuth2Response.getProviderId();
            UserEntity existData = userRepository.findByUserid(userid);

            String role = "ROLE_USER";
            if (existData == null) {
                log.info("💡Oauth2Client 사용자 접근 로그에 신규 등록: {}", userid);
                UserEntity userEntity = new UserEntity();
                userEntity.setUserid(userid);
                userEntity.setUsername(oAuth2Response.getName());
                userEntity.setEmail(oAuth2Response.getEmail());
                userEntity.setRole(role);
                userEntity.setCreatedat(LocalDateTime.now());

                userRepository.save(userEntity);
            } else {
                log.info("💡Oauth2Client 사용자 접근 사용자 로그 수정(email): {}", userid);
                existData.setUserid(userid);
                existData.setEmail(oAuth2Response.getEmail());
                LocalDateTime.now();
                existData.setUpdatedat(LocalDateTime.now());
                userRepository.save(existData);
            }

            return new CustomOAuth2User(oAuth2Response, role);
        } catch (OAuth2AuthenticationException e) {
            log.error("❌ oAuth2 사용자 정보 로딩 중 인증 예외 발생", e);
            throw e; 
        } catch (Exception e) {
            throw e;
        }
    }

    private void logAttributes(Map<String, Object> attributes) {
    // 전체 attributes 로그 출력
    log.info("💡응답 Attributes 전체 목록:");

    attributes.forEach((key, value) -> {
        log.info("- {}: {}", key, value);
    });

}

}

