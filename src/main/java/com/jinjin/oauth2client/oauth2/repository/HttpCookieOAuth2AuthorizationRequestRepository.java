package com.jinjin.oauth2client.oauth2.repository;

import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.oauth2.client.web.AuthorizationRequestRepository;
import org.springframework.security.oauth2.core.endpoint.OAuth2AuthorizationRequest;
import org.springframework.stereotype.Component;
import org.springframework.util.SerializationUtils;

import com.jinjin.oauth2client.util.CookieUtils;
import com.nimbusds.oauth2.sdk.util.StringUtils;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

// OAuth2 로그인 과정의 state, redirect_uri 저장
// CSRF 방어 핵심 요소
// 권장 : 쿠키 기반 구현 (프론트/백 분리 시 필수)
@Component
public class HttpCookieOAuth2AuthorizationRequestRepository
        implements AuthorizationRequestRepository<OAuth2AuthorizationRequest> {

    private static final Logger log = LoggerFactory.getLogger(HttpCookieOAuth2AuthorizationRequestRepository.class);

    public static final String OAUTH2_AUTHORIZATION_REQUEST_COOKIE_NAME = "oauth2_auth_request";
    public static final String REDIRECT_URI_PARAM_COOKIE_NAME = "redirect_uri";

    // ✅ 개발 중 넉넉하게 (인가요청 -> 로그인 -> 콜백까지 여유)
    private static final int cookieExpireSeconds = 180;

    // ✅ 로컬 HTTP 개발 기준: Lax (운영 HTTPS + 외부 IdP면 None+Secure로 바꿔야 함)
    private static final String SAME_SITE = "Lax";
    private static final boolean SECURE_COOKIE = false;

    @Override
    public OAuth2AuthorizationRequest loadAuthorizationRequest(HttpServletRequest request) {
        Optional<Cookie> cookie = CookieUtils.getCookie(request, OAUTH2_AUTHORIZATION_REQUEST_COOKIE_NAME);
        if (cookie.isPresent()) {
            OAuth2AuthorizationRequest authRequest = CookieUtils.deserialize(cookie.get(),
                    OAuth2AuthorizationRequest.class);
            log.info("📂 [LOAD] OAuth2AuthorizationRequest 쿠키 로드");
            return authRequest;
        } else {
            log.info("⚠️ [LOAD] OAuth2AuthorizationRequest 쿠키 없음");
            return null;
        }
    }

    @Override
    public void saveAuthorizationRequest(OAuth2AuthorizationRequest authorizationRequest,
                                         HttpServletRequest request,
                                         HttpServletResponse response) {


        // ✅ oauth2_auth_request는 Base64 URL-safe라 인코딩 불필요 (URLEncoder 쓰면 깨질 수 있음)
        String serializedAuthRequest = CookieUtils.serialize(authorizationRequest);
        CookieUtils.addCookie(response,
                OAUTH2_AUTHORIZATION_REQUEST_COOKIE_NAME,
                serializedAuthRequest,
                cookieExpireSeconds,
                SAME_SITE,
                SECURE_COOKIE,
                false // urlEncode = false
        );
        log.info("📂 [SAVE] AuthRequest쿠키 저장: ");
        // oauth2/authorization/{id}?redirect_uri=...로 들어오는 케이스를 지원하려면 아래 유지.
        String redirectUriAfterLogin = request.getParameter(REDIRECT_URI_PARAM_COOKIE_NAME);
        if (StringUtils.isNotBlank(redirectUriAfterLogin)) {
            log.info("📂 [SAVE] redirect_uri 파라미터 감지(쿠키 저장): {}", redirectUriAfterLogin);
            CookieUtils.addCookie(response,
                    REDIRECT_URI_PARAM_COOKIE_NAME,
                    redirectUriAfterLogin,
                    cookieExpireSeconds,
                    SAME_SITE,
                    SECURE_COOKIE,
                    true // urlEncode = true
            );
        }
    }
    @Override
    public OAuth2AuthorizationRequest removeAuthorizationRequest(HttpServletRequest request,
                                                                HttpServletResponse response) {
        OAuth2AuthorizationRequest authorizationRequest = loadAuthorizationRequest(request);
        removeAuthorizationRequestCookies(request, response);
        return authorizationRequest;
    }


    /**
     * OAuth2 임시 쿠키 삭제
     * - oauth2_auth_request
     * - redirect_uri
     * 주의: addCookie와 동일한 속성(SameSite/Secure/Path)을 맞춰야 삭제가 확실히 됨
     */
    public void removeAuthorizationRequestCookies(HttpServletRequest request,
                                                HttpServletResponse response) {

        // oauth2_auth_request 삭제
        CookieUtils.deleteCookie(
                response,
                OAUTH2_AUTHORIZATION_REQUEST_COOKIE_NAME,
                SAME_SITE,
                SECURE_COOKIE
        );

        // redirect_uri 삭제 (성공/실패 핸들러 외에도 여기서 같이 지우는 게 안전)
        CookieUtils.deleteCookie(
                response,
                REDIRECT_URI_PARAM_COOKIE_NAME,
                SAME_SITE,
                SECURE_COOKIE
        );

        log.info("📂 [REMOVE] OAuth2 관련 쿠키 삭제 완료 (auth_request, redirect_uri)");
    }
    }


