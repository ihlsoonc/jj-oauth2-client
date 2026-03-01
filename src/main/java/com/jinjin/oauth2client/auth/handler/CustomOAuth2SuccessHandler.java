package com.jinjin.oauth2client.auth.handler;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClient;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import com.jinjin.oauth2client.oauth2.config.OAuth2RedirectProperties;
import com.jinjin.oauth2client.oauth2.repository.HttpCookieOAuth2AuthorizationRequestRepository;
import com.jinjin.oauth2client.util.CookieUtils;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
@RequiredArgsConstructor // OAuth2AuthorizedClientService 주입을 위해 필요
public class CustomOAuth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    private final OAuth2RedirectProperties redirectProperties;

    // ✅ Repository와 동일 정책으로 맞추기 (운영은 None + Secure로 분기 권장)
    private static final String SAME_SITE = "Lax";
    private static final boolean SECURE_COOKIE = false;

    private final OAuth2AuthorizedClientService authorizedClientService;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication) throws IOException, ServletException {
        log.info("🟢 CustomOAuth2SuccessHandler handler 수행");
        // 1) redirect_uri 쿠키 읽기 + URL decode
        String redirectUri = CookieUtils
                .getCookie(request, HttpCookieOAuth2AuthorizationRequestRepository.REDIRECT_URI_PARAM_COOKIE_NAME)
                .map(Cookie::getValue)
                .map(CookieUtils::urlDecode)
                .orElse("/");

        redirectUri = sanitizeRedirectUri(redirectUri);

        // 예: OIDC면 name/roles 추출
        String name = null;
        String roles = null;

        Object principal = authentication.getPrincipal();
        if (principal instanceof OidcUser oidcUser) {
            // 보통 name claim은 "name" 또는 "preferred_username" 등일 수 있음
            Object claimName = oidcUser.getClaims().get("name");
            if (claimName == null)
                claimName = oidcUser.getClaims().get("preferred_username");
            name = (claimName != null ? String.valueOf(claimName) : null);
        }

        // roles: authorities에서 ROLE_XXX만 뽑아서 CSV로
        roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.joining(","));

        // URL encode (null 방어)
        String qName = URLEncoder.encode(name != null ? name : "", StandardCharsets.UTF_8);
        String qRoles = URLEncoder.encode(roles != null ? roles : "", StandardCharsets.UTF_8);

        // redirectUri에 query 붙이기 (기존 query가 있을 수도 있으니 ?/& 분기)
        String sep = redirectUri.contains("?") ? "&" : "?";
        String finalRedirect = redirectUri + sep + "name=" + qName + "&roles=" + qRoles;
        // =========================
        // ✅ 쿠키 삭제
        // =========================
        // clearAuthenticationAttributes(request, response);
        response.sendRedirect(finalRedirect);
    }


    private void clearAuthenticationAttributes(HttpServletRequest request, HttpServletResponse response) {
        CookieUtils.deleteCookie(response,
                HttpCookieOAuth2AuthorizationRequestRepository.OAUTH2_AUTHORIZATION_REQUEST_COOKIE_NAME,
                SAME_SITE, SECURE_COOKIE);
        CookieUtils.deleteCookie(response,
                HttpCookieOAuth2AuthorizationRequestRepository.REDIRECT_URI_PARAM_COOKIE_NAME,
                SAME_SITE, SECURE_COOKIE);
    }

    /**
     * 오픈 리다이렉트 방지용 최소 검증
     * - 절대경로로 외부 도메인으로 튀는 걸 막음
     */
    private String sanitizeRedirectUri(String redirectUri) {
        try {
            // 상대 경로는 그대로 허용
            if (redirectUri.startsWith("/")) {
                return redirectUri;
            }

            URI uri = URI.create(redirectUri);

            String origin = uri.getScheme() + "://" + uri.getHost() + ":" + uri.getPort();

            if (redirectProperties.getAllowedOrigins().contains(origin)) {
                return redirectUri; // ✅ 쿠키에 저장된 값 그대로
            }

            log.warn("⚠️ 허용되지 않은 redirectUri 차단: {}", redirectUri);
            return "/";

        } catch (Exception e) {
            log.warn("⚠️ redirectUri 파싱 실패: {}", redirectUri, e);
            return "/";
        }
    }

    
    private void checkDPoPToken(Authentication authentication) {
        if (!(authentication instanceof OAuth2AuthenticationToken oauthToken)) {
            return;
        }

        OAuth2AuthorizedClient client = authorizedClientService.loadAuthorizedClient(
                oauthToken.getAuthorizedClientRegistrationId(),
                oauthToken.getName());

        if (client == null || client.getAccessToken() == null) {
            log.warn("⚠️ OAuth2AuthorizedClient 또는 AccessToken이 없습니다.");
            return;
        }

        // ==========================================
        // ✅ [추가] Refresh Token 발급 여부 확인
        // ==========================================
        boolean hasRefreshToken = (client.getRefreshToken() != null);
        int refreshLen = hasRefreshToken ? client.getRefreshToken().getTokenValue().length() : 0;

        log.info("🟢 RefreshToken 존재 여부: {}, len={}", hasRefreshToken, refreshLen);

        // Access Token 정보
        String tokenType = client.getAccessToken().getTokenType().getValue();
        String tokenValue = client.getAccessToken().getTokenValue();

        log.info("🟢 발급된 Access Token token_type: {}", tokenType);

        // ✅ 1) token_type만으로 DPoP 판단하면 오탐 가능 -> JWT면 cnf.jkt로 확인
        boolean dpopBound = false;
        String jkt = null;

        try {
            // JWT payload(2번째 파트)만 base64url 디코딩해서 cnf.jkt를 찾아봄 (로그용)
            String[] parts = tokenValue.split("\\.");
            if (parts.length >= 2) {
                String payloadJson = new String(java.util.Base64.getUrlDecoder().decode(parts[1]),
                        java.nio.charset.StandardCharsets.UTF_8);

                if (payloadJson.contains("\"cnf\"") && payloadJson.contains("\"jkt\"")) {
                    dpopBound = true;

                    // "jkt":"..." 값을 간단 추출(로그용)
                    int idx = payloadJson.indexOf("\"jkt\"");
                    if (idx >= 0) {
                        int colon = payloadJson.indexOf(":", idx);
                        int q1 = payloadJson.indexOf("\"", colon + 1);
                        int q2 = payloadJson.indexOf("\"", q1 + 1);
                        if (q1 >= 0 && q2 > q1) {
                            jkt = payloadJson.substring(q1 + 1, q2);
                        }
                    }
                }
            }
        } catch (Exception e) {
            log.debug("DPoP cnf.jkt 판별 중 예외(무시 가능): {}", e.toString());
        }

        if (dpopBound) {
            log.info("🟢 DPoP-bound 토큰 확인(cnf.jkt 존재). jkt={}", (jkt != null ? jkt : "(unknown)"));
        } else {
            log.info("⚠️ cnf.jkt가 없어 DPoP-bound로 확인되지 않았습니다. token_type={}", tokenType);
        }
    }

}
