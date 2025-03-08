package com.jinjin.kpcspiserver.common.oauth2client.service;

import java.io.IOException;
import java.util.Collection;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import com.jinjin.kpcspiserver.common.jwt.JwtProperties;
import com.jinjin.kpcspiserver.common.jwt.service.JWTUtil;
import com.jinjin.kpcspiserver.common.oauth2client.dto.CustomOAuth2User;
import com.jinjin.kpcspiserver.common.oauth2client.repository.HttpCookieOAuth2AuthorizationRequestRepository;
import com.jinjin.kpcspiserver.common.oauth2client.repository.HttpCookieOAuth2AuthorizationRequestRepository.CookieUtils;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@AllArgsConstructor
@Component
    public class CustomOAuth2LoginSuccessHandler implements AuthenticationSuccessHandler {

    private final JWTUtil jwtUtil;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {

        log.info("\n\n==================== OAuth2 로그인 성공 ======================");

        String redirectUri = CookieUtils.getCookie(request, HttpCookieOAuth2AuthorizationRequestRepository.REDIRECT_URI_PARAM_COOKIE_NAME)
        .map(Cookie::getValue)
        .orElse(null);

        if (redirectUri != null) {
            log.info("🟢 전달받은 redirectUri: {}", redirectUri);
        } else {
            log.info("⚠️ redirectUri가 없습니다. 기본값으로 처리 예정 (/)");
            redirectUri = "/";
        }

        if (authentication.getPrincipal() instanceof OidcUser oidcUser) {
            // OIDC 로그인 (ex: Google 로그인 등 OIDC 기반 로그인 처리)
 
            // 필요 시 Client 정보 조회
            OAuth2AuthenticationToken oauthToken = (OAuth2AuthenticationToken) authentication;
            String name = oauthToken.getPrincipal().getName();
            log.info("🟢 oauthToken Principal: {}", name);
            log.info("🟢 oauthToken Principal Attributes: {}", oauthToken.getPrincipal().getAttributes());

            // 사용자 권한 가져오기
            Collection<? extends GrantedAuthority> authorities = authentication.getAuthorities();
            String roles = authorities.stream()
                    .findFirst()
                    .map(GrantedAuthority::getAuthority)
                    .orElse("ROLE_USER");  // 기본값 지정 가능
        
            log.info("🟢 authentication 사용자 권한: {}", roles);
        
            // JWT 생성 및 쿠키 설정
            processJwtAndCookie(response, name, roles);
            response.sendRedirect(redirectUri);  // OIDC 로그인 성공 후 리다이렉트

        } else if (authentication.getPrincipal() instanceof CustomOAuth2User customUserDetails) {
            // 일반 OAuth2 로그인 (ex: Naver, Kakao 등 일반 OAuth2 기반 로그인 처리)
            String username = customUserDetails.getName();
            log.info("🟢 OAuth2 사용자 이름: {}", username);
        
            // 사용자 권한 가져오기
            Collection<? extends GrantedAuthority> authorities = authentication.getAuthorities();
            String roles = authorities.stream()
                    .findFirst()
                    .map(GrantedAuthority::getAuthority)
                    .orElse("ROLE_USER");  // 기본값 지정 가능
        
            log.info("🟢 authentication 사용자 권한: {}", roles);
        
            // JWT 생성 및 쿠키 설정
            processJwtAndCookie(response, username, roles);
            response.sendRedirect(redirectUri);  // OAuth2 로그인 성공 후 리다이렉트
        } else {
            log.warn("⚠️ 알 수 없는 사용자 타입: {}", authentication.getPrincipal().getClass().getName());
            response.sendRedirect(redirectUri);  // 기본 리다이렉트
        }
    }

    // 필요한 의존성 주입
    @Autowired
    private JwtProperties jwtProperties;
    private JWTUtil jwtutil;

    private void processJwtAndCookie(HttpServletResponse response, String username, String role) {
        // 기존 쿠키 모두 삭제하는 로직 추가
        clearAllCookies(response);
    
        // vue에서 cookie의 refresh로 access를 즉시 재발급 받으므로 아래의 로직은 현재 필요없음. (access 토큰 생성 및 쿠키에 추가가)
        // String accessToken = jwtUtil.createJwt("Authorization", username, role, jwtProperties.getAccessTokenExpiration() / 1000L);
        // Cookie accessCookie = createCookie("Authorization", accessToken, jwtProperties.getCookieMaxAge());
        // response.addCookie(accessCookie);
    
        // Refresh Token 생성
        String refreshToken = jwtUtil.createJwt("Refresh", username, role, jwtProperties.getRefreshTokenExpiration());
    
        // RefreshToken 쿠키 추가
        Cookie refreshCookie = createCookie("Refresh", refreshToken, (int) (jwtProperties.getRefreshTokenExpiration() / 1000L));
        response.addCookie(refreshCookie);
    
        // refreshDB에 추가
        jwtUtil.addRefreshEntity(username, refreshToken, jwtProperties.getRefreshTokenExpiration());
    }
    
    /**
     * 모든 쿠키 삭제 메서드
     */
    private void clearAllCookies(HttpServletResponse response) {
        Cookie deleteAccess = createCookie("Authorization", "", 0);
        Cookie deleteRefresh = createCookie("Refresh", "", 0);
        Cookie deleteRedirect = createCookie("redirect_uri", "", 0);
        Cookie deleteAuthRequest = createCookie("oauth2_auth_request", "", 0);
    
        response.addCookie(deleteAccess);
        response.addCookie(deleteRefresh);
        response.addCookie(deleteRedirect);
        response.addCookie(deleteAuthRequest);
    }
    
    /**
     * 쿠키 생성 메서드 
     */
    private Cookie createCookie(String name, String value, int maxAge) {
        Cookie cookie = new Cookie(name, value);
        cookie.setHttpOnly(true);
        cookie.setPath("/");
        cookie.setMaxAge(maxAge);
        return cookie;
    }
    
}

