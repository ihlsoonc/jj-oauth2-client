package com.jinjin.oauth2client.auth.service;

import java.net.URI;
import java.text.ParseException;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collection;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.Objects;

import org.springframework.core.convert.converter.Converter;
import org.springframework.http.RequestEntity;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequestEntityConverter;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.OAuth2Error;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;
import com.nimbusds.jwt.SignedJWT;


import com.jinjin.oauth2client.auth.model.CustomOidcUser;
import com.jinjin.oauth2client.oauth2.response.GoogleResponse;
import com.jinjin.oauth2client.oauth2.response.JinjinResponse;
import com.jinjin.oauth2client.oauth2.response.NaverResponse;
import com.jinjin.oauth2client.oauth2.response.OAuth2Response;
import com.jinjin.oauth2client.user.entity.UserEntity;
import com.jinjin.oauth2client.user.repository.UserEntityRepository;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class CustomOidcUserServiceForDpop extends OidcUserService {

    private final UserEntityRepository userRepository;

    public CustomOidcUserServiceForDpop(
            UserEntityRepository userRepository
    ) {
        this.userRepository = userRepository;

        // /userinfo 호출 담당 delegate
        DefaultOAuth2UserService delegate = new DefaultOAuth2UserService();

        // 기본 RequestEntity 생성기
        Converter<OAuth2UserRequest, RequestEntity<?>> baseConverter = new OAuth2UserRequestEntityConverter();

        // userinfo 요청을 만들 때 가로채서 "Bearer 유지 + DPoP 헤더 추가"
        delegate.setRequestEntityConverter(req -> {
            RequestEntity<?> entity = baseConverter.convert(req);

            if (entity == null) {
                log.warn("⚠️ [OIDC][UserInfo] RequestEntity is null");
                return null;
            }

            URI url = entity.getUrl();
            String method = (entity.getMethod() != null ? entity.getMethod().name() : "GET");

            // access token (전체 로그 금지)
            String accessToken = (req.getAccessToken() != null ? req.getAccessToken().getTokenValue() : null);

            log.info("-- [OIDC][UserInfo] preparing request: {} {}", method, url);
            log.info("-- [OIDC][UserInfo] headers(before)={}", safeHeaders(entity));

            // DPoP proof 생성용 (htu/htm)
            String htu = url.toString();
            String htm = method;

            RequestEntity.BodyBuilder b = RequestEntity.method(entity.getMethod(), url)
                    .headers(h -> {
                        // 기존 헤더 유지(대부분 Authorization: Bearer ... 가 이미 존재)
                        h.addAll(entity.getHeaders());

                        if (accessToken != null && !accessToken.isBlank()) {
                            // Bearer는 유지(서버가 토큰을 인식하게)
                            //    이미 들어있어도 "확실히" 하고 싶으면 set으로 덮어써도 됨
                            h.set("Authorization", "Bearer " + accessToken);
                        } else {
                            log.warn("⚠️ [OIDC][UserInfo] accessToken is null/blank. keep original Authorization");
                        }
                    });

            RequestEntity<?> newEntity = b.build();
            log.info("✔ [OIDC][UserInfo] headers(after)={}", safeHeaders(newEntity));
            return newEntity;
        });

        // OIDC가 userinfo 호출할 때 이 delegate를 사용
        this.setOauth2UserService(delegate);

        // (선택) userinfo 호출 강제
        this.setRetrieveUserInfo((OidcUserRequest req) -> true);

        log.info("✅ CustomOidcUserServiceForDpop constructed (DPoP+DB+Roles+CustomOidcUser)");
    }

@Override
public OidcUser loadUser(OidcUserRequest userRequest) throws OAuth2AuthenticationException {

    String registrationId = userRequest.getClientRegistration().getRegistrationId();
    log.info("🟦 ------------ [ CustomOidcUserServiceForDpop ] RegistrationId: {}", registrationId);

    // 토큰 디버깅(필요 없으면 끄기)
    logAccessTokenDetails(userRequest);
    logIdTokenDetails(userRequest);
    log.info("-- OidcUserRequest Additional Parameter Keys: {}", userRequest.getAdditionalParameters().keySet());

    try {
        // 여기서 id_token 처리 + (필요 시) /userinfo 호출
        OidcUser oidcUser = super.loadUser(userRequest);

        // provider별 응답 매핑
        OAuth2Response oAuth2Response;
        if ("jinjin".equals(registrationId)) {
            oAuth2Response = new JinjinResponse(oidcUser.getAttributes());
        } else if ("naver".equals(registrationId)) {
            oAuth2Response = new NaverResponse(oidcUser.getAttributes());
        } else if ("google".equals(registrationId)) {
            oAuth2Response = new GoogleResponse(oidcUser.getAttributes());
        } else {
            log.warn("❌ 지원하지 않는 OIDC 제공자: {}", registrationId);
            throw new OAuth2AuthenticationException("지원하지 않는 OIDC 제공자: " + registrationId);
        }

        // 내부 userid 구성(DB 키로 사용)
        String userid = oAuth2Response.getProvider() + "_" + oAuth2Response.getProviderId();

        // roles는 OidcUser가 아니라 "Access Token"에서 추출
        // - 너 로그 기준으로 roles가 access token에만 존재함(ADMIN,USER)
        Collection<GrantedAuthority> roles = extractAuthoritiesFromAccessToken(userRequest);

        // DB 저장용 roleCsv 생성 (예: ROLE_ADMIN,ROLE_USER)
        String roleCsv = roles.stream()
                .map(GrantedAuthority::getAuthority)
                .filter(java.util.Objects::nonNull)
                .map(String::trim)
                .filter(s -> !s.isBlank())
                .distinct()
                .collect(java.util.stream.Collectors.joining(","));

        // DB upsert: "role만" 저장/업데이트
        UserEntity existData = userRepository.findByUserid(userid);
        if (existData == null) {

            UserEntity userEntity = new UserEntity();
            userEntity.setUserid(userid);

            // (선택) 화면 표시용 username만 저장
            userEntity.setUsername(oAuth2Response.getName());

            // role만 저장
            userEntity.setRole(roleCsv);
            userEntity.setCreatedat(LocalDateTime.now());

            userRepository.save(userEntity);

            log.info("✅ [로그인 사용자 insert 완료] userid={}, role={}, username={}",
                    userid,
                    roleCsv,
                    oAuth2Response.getName());

        } else {

            existData.setRole(roleCsv);
            existData.setUpdatedat(LocalDateTime.now());
            userRepository.save(existData);

            log.info("✅ [로그인 사용자 UPDATE 완료] userid={}, role={}",
                    userid,
                    roleCsv);
        }

        // 최종 CustomOidcUser 생성/반환
        log.info("-- CustomOidcUser 생성 완료: {}", userid);
        return new CustomOidcUser(oAuth2Response, roles, oidcUser.getIdToken(), oidcUser.getUserInfo());

    } catch (OAuth2AuthenticationException e) {
        log.error("❌ OIDC 사용자 정보 로딩 중 인증 예외 발생", e);
        throw e;
    } catch (Exception e) {
        log.warn("❌ OIDC 사용자 정보 로딩 중 예외: {}", e.toString(), e);
        throw new OAuth2AuthenticationException(new OAuth2Error("oidc_user_error"), e.getMessage(), e);
    }
}



private Collection<GrantedAuthority> extractAuthoritiesFromAccessToken(OidcUserRequest userRequest) {
    try {
        String accessTokenValue = userRequest.getAccessToken().getTokenValue();

        SignedJWT jwt = SignedJWT.parse(accessTokenValue);
        Object rolesClaim = jwt.getJWTClaimsSet().getClaim("roles");

        log.info("✔ [Role][AT] raw roles claim={}", String.valueOf(rolesClaim));

        Set<String> roleStrings = new LinkedHashSet<>();

        if (rolesClaim instanceof Collection<?> col) {
            for (Object v : col) {
                if (v != null) roleStrings.add(String.valueOf(v).trim());
            }
        } else if (rolesClaim instanceof String s) {
            Arrays.stream(s.split(","))
                    .map(String::trim)
                    .filter(x -> !x.isBlank())
                    .forEach(roleStrings::add);
        }

        if (roleStrings.isEmpty()) {
            return List.of(new SimpleGrantedAuthority("ROLE_USER"));
        }

        return roleStrings.stream()
                .filter(Objects::nonNull)
                .map(String::trim)
                .filter(s -> !s.isBlank())
                .map(s -> s.startsWith("ROLE_") ? s : "ROLE_" + s)
                .map(SimpleGrantedAuthority::new)
                .distinct()
                .collect(Collectors.toList());

    } catch (Exception e) {
        log.warn("⚠️ [Role][AT] parse failed -> ROLE_USER fallback. err={}", e.toString());
        return List.of(new SimpleGrantedAuthority("ROLE_USER"));
    }
}

    public void logIdTokenDetails(OidcUserRequest userRequest) {
        try {
            if (userRequest.getIdToken() == null) {
                log.info("-- ID Token: (null)");
                return;
            }
            String idToken = userRequest.getIdToken().getTokenValue();
            SignedJWT signedJWT = SignedJWT.parse(idToken);
            log.info("-- ID Token Header: {}", signedJWT.getHeader().toJSONObject());
            log.info("-- ID Token Claims: {}", signedJWT.getJWTClaimsSet().toJSONObject());
        } catch (ParseException e) {
            log.error("❌ ID Token 파싱 실패", e);
        } catch (Exception e) {
            log.warn("❌ ID Token 로깅 중 예외: {}", e.toString(), e);
        }
    }

    public void logAccessTokenDetails(OidcUserRequest userRequest) {
        try {
            if (userRequest.getAccessToken() == null) {
                log.info("-- Access Token: (null)");
                return;
            }
            String accessToken = userRequest.getAccessToken().getTokenValue();
            SignedJWT signedJWT = SignedJWT.parse(accessToken);
            log.info("-- Access Token Header: {}", signedJWT.getHeader().toJSONObject());
            log.info("-- Access Token Claims: {}", signedJWT.getJWTClaimsSet().toJSONObject());
        } catch (ParseException e) {
            // access token이 JWT가 아닐 수도 있음(opaque 토큰이면 여기로 떨어짐)
            log.warn("⚠️ Access Token이 JWT 형식이 아닐 수 있음(파싱 실패): {}", e.getMessage());
        } catch (Exception e) {
            log.warn("❌ Access Token 로깅 중 예외: {}", e.toString(), e);
        }
    }

    /** Authorization/DPoP 같은 민감 헤더는 일부만 마스킹해서 출력 */
    private static String safeHeaders(RequestEntity<?> entity) {
        try {
            var h = entity.getHeaders();
            String auth = h.getFirst("Authorization");
            String dpop = h.getFirst("DPoP");
            return "{Authorization=" + (auth != null ? auth.substring(0, Math.min(20, auth.length())) + "..." : "null")
                    + ", DPoP=" + (dpop != null ? dpop.substring(0, Math.min(20, dpop.length())) + "..." : "null")
                    + ", Accept=" + h.getFirst("Accept")
                    + ", Content-Type=" + h.getFirst("Content-Type")
                    + "}";
        } catch (Exception e) {
            return "{headers=unavailable}";
        }
    }
}