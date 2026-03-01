package com.jinjin.oauth2client.auth.handler;

import java.io.IOException;
import java.net.URI;
import java.util.Optional;

import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.AuthenticationFailureHandler;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.util.UriComponentsBuilder;

import com.jinjin.oauth2client.oauth2.repository.HttpCookieOAuth2AuthorizationRequestRepository;
import com.jinjin.oauth2client.util.CookieUtils;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * OAuth2 로그인 실패 처리 핸들러
 * - 실패 사유 로깅
 * - redirect_uri 쿠키 기반으로 프론트로 에러 리다이렉트
 * - OAuth2 임시 쿠키 정리
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class OAuth2LoginFailureHandler implements AuthenticationFailureHandler {

    // ✅ 기본 실패 리다이렉트(프로젝트에 맞게)
    private static final String DEFAULT_FAILURE_REDIRECT = "http://localhost:9000/login";

    // ✅ repo와 동일 정책으로 맞추기 (운영은 None+Secure로 분기 권장)
    private static final String SAME_SITE = "Lax";
    private static final boolean SECURE_COOKIE = false;

    @Override
    public void onAuthenticationFailure(HttpServletRequest request,
                                        HttpServletResponse response,
                                        AuthenticationException exception) throws IOException, ServletException {

        String rawMessage = (exception.getMessage() == null) ? "OAuth2 로그인 실패" : exception.getMessage();
        log.error("❌ OAuth2 로그인 실패: {}", rawMessage, exception);

        // 1) redirect_uri 쿠키 로드(+decode) → 없으면 기본값
        String targetUrl = resolveRedirectUriFromCookie(request)
                .orElse(DEFAULT_FAILURE_REDIRECT);

        // 2) 오픈 리다이렉트 방지
        targetUrl = sanitizeRedirectUri(targetUrl);

        // 3) 클라이언트에 줄 메시지 정리
        String errorCode = "OAUTH2_LOGIN_FAILED";
        String errorMessage = sanitizeForClient(rawMessage);

        // 4) 에러 파라미터 구성 (인코딩은 UriComponentsBuilder에 맡김)
        URI redirect = UriComponentsBuilder
                .fromUriString(targetUrl)
                .queryParam("error", "true")
                .queryParam("error_code", errorCode)
                .queryParam("error_message", errorMessage)
                .build()
                .toUri();

        // 5) OAuth2 임시 쿠키 정리 (삭제도 Set-Cookie 방식으로 통일)
        CookieUtils.deleteCookie(response,
                HttpCookieOAuth2AuthorizationRequestRepository.REDIRECT_URI_PARAM_COOKIE_NAME,
                SAME_SITE, SECURE_COOKIE);

        CookieUtils.deleteCookie(response,
                HttpCookieOAuth2AuthorizationRequestRepository.OAUTH2_AUTHORIZATION_REQUEST_COOKIE_NAME,
                SAME_SITE, SECURE_COOKIE);

        // 6) 리다이렉트
        response.sendRedirect(redirect.toString());
    }

    private Optional<String> resolveRedirectUriFromCookie(HttpServletRequest request) {
        return CookieUtils.getCookie(request, HttpCookieOAuth2AuthorizationRequestRepository.REDIRECT_URI_PARAM_COOKIE_NAME)
                .map(Cookie::getValue)
                .map(CookieUtils::urlDecode) // ✅ 저장 시 urlEncode=true였으니 decode
                .filter(StringUtils::hasText);
    }

    private String sanitizeForClient(String message) {
        String m = message.toLowerCase();

        // 필요 시 케이스 더 추가
        if (m.contains("state")) {
            return "로그인 정보가 만료되었습니다. 다시 시도해주세요.";
        }
        if (m.contains("authorization_request_not_found")) {
            return "로그인 요청 정보가 없습니다. 다시 시도해주세요.";
        }
        return message;
    }

    /**
     * 최소한의 오픈 리다이렉트 방지
     * - 상대경로(/...)는 허용
     * - 절대 URL은 localhost/127.0.0.1 + 허용 포트만 허용(프로젝트에 맞게 수정)
     */
    private String sanitizeRedirectUri(String redirectUri) {
        try {
            if (redirectUri.startsWith("/")) return redirectUri;

            URI uri = URI.create(redirectUri);
            String host = uri.getHost();
            int port = uri.getPort();

            boolean allowedHost = "localhost".equals(host) || "127.0.0.1".equals(host);
            boolean allowedPort = (port == 9000 || port == 3000 || port == 5173); // ✅ 네 프론트 포트로 맞추기

            if (allowedHost && allowedPort) return redirectUri;

            log.warn("⚠️ 허용되지 않은 redirectUri 차단: {}", redirectUri);
            return DEFAULT_FAILURE_REDIRECT;
        } catch (Exception e) {
            log.warn("⚠️ redirectUri 파싱 실패: {}, 기본값 사용", redirectUri);
            return DEFAULT_FAILURE_REDIRECT;
        }
    }
}
