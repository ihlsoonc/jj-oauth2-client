package com.jinjin.oauth2client.config;


import java.util.Arrays;
import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.client.endpoint.OAuth2AccessTokenResponseClient;
import org.springframework.security.oauth2.client.endpoint.OAuth2AuthorizationCodeGrantRequest;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.AuthenticationFailureHandler;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.authentication.logout.LogoutSuccessHandler;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import jakarta.servlet.http.HttpServletResponse;

import com.jinjin.oauth2client.auth.service.CustomOAuth2UserService;
import com.jinjin.oauth2client.auth.service.CustomOidcUserServiceForDpop;
import com.jinjin.oauth2client.loggingFilter.CorsLoggingFilter;
import com.jinjin.oauth2client.loggingFilter.RequestLoggingFilter;
import com.jinjin.oauth2client.loggingFilter.SecurityContextLoggingFilter;
import com.jinjin.oauth2client.oauth2.repository.HttpCookieOAuth2AuthorizationRequestRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RequiredArgsConstructor
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // ---------------------------------------------------------------------
    // 기본 설정 / 프로퍼티
    // ---------------------------------------------------------------------
    private final ClientWebProperties clientWebProperties; // client.web-ports 읽기 (CORS/CSP 허용 Origin)
    private final WebPermitPaths webPermitPaths; // permitAll 경로 모음

    // ---------------------------------------------------------------------
    // OAuth2 / OIDC 핵심 컴포넌트
    // ---------------------------------------------------------------------
    private final ClientRegistrationRepository clientRegistrationRepository; // Provider 등록 정보 저장소
    private final OAuth2AuthorizedClientService customAuthorizedClientService; // access/refresh token 저장/조회

    private final CustomOAuth2UserService customOAuth2UserService; // OAuth2 UserInfo 처리
    private final CustomOidcUserServiceForDpop customOidcUserServiceForDpop; // OIDC UserInfo 처리 (DPoP 포함)

    // ---------------------------------------------------------------------
    // 로그인/로그아웃 핸들러
    // ---------------------------------------------------------------------
    private final AuthenticationSuccessHandler customSuccessHandler;
    private final AuthenticationFailureHandler customFailureHandler;
    private final LogoutSuccessHandler customOidcLogoutSuccessHandler;

    // ---------------------------------------------------------------------
    // AuthorizationRequest 저장소 (쿠키 기반 state/redirect_uri 등 저장)
    // ---------------------------------------------------------------------
    private final HttpCookieOAuth2AuthorizationRequestRepository httpCookieOAuth2AuthorizationRequestRepository;

    // ---------------------------------------------------------------------
    // 토큰 교환 클라이언트 (dpop.enabled에 따라 DPoP/기본 클라이언트 선택)
    // ---------------------------------------------------------------------
    private final OAuth2AccessTokenResponseClient<OAuth2AuthorizationCodeGrantRequest> selectedTokenResponseClient;

    // =====================================================================
    // Security Filter Chain
    // =====================================================================
    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            RequestLoggingFilter requestLoggingFilter,
            CorsLoggingFilter corsLoggingFilter,
            SecurityContextLoggingFilter securityContextLoggingFilter
    ) throws Exception {

        // -----------------------------------------------------------------
        // 기본 보안 기능 비활성화 (OAuth2 Login만 사용)
        // -----------------------------------------------------------------
        http.csrf(AbstractHttpConfigurer::disable);
        http.httpBasic(AbstractHttpConfigurer::disable);
        http.formLogin(AbstractHttpConfigurer::disable);

        // -----------------------------------------------------------------
        // CORS (corsConfigurationSource Bean 사용)
        // -----------------------------------------------------------------
        http.cors(Customizer.withDefaults());

        // -----------------------------------------------------------------
        // 인가 정책 (permitAll + 나머지 authenticated)
        // -----------------------------------------------------------------
        http.authorizeHttpRequests(authorize -> {
            for (String path : webPermitPaths.getPermitAllPaths()) {
                authorize.requestMatchers(path).permitAll();
                log.info("✅ permitAll 경로: {}", path);
            }
            authorize.anyRequest().authenticated();
        });

        // -----------------------------------------------------------------
        // OAuth2/OIDC 로그인 설정
        //  - authorizationEndpoint: state/redirect_uri 등을 쿠키에 저장
        //  - tokenEndpoint: 토큰 교환 시 DPoP 처리 (선택된 client 적용)
        //  - userInfoEndpoint: UserInfo 호출 시 DPoP 처리
        // -----------------------------------------------------------------

        http.exceptionHandling(e -> e
            .authenticationEntryPoint((request, response, authException) -> {
                response.sendError(HttpServletResponse.SC_UNAUTHORIZED); // unauthorized인 경우 /login으로 redirect하지 않고 reponse함
            })
        );
        
        http.oauth2Login(oauth2 -> oauth2
                .clientRegistrationRepository(clientRegistrationRepository)
                .authorizedClientService(customAuthorizedClientService)
                .successHandler(customSuccessHandler)
                .failureHandler(customFailureHandler)

                .authorizationEndpoint(endpoint -> endpoint
                        .authorizationRequestRepository(httpCookieOAuth2AuthorizationRequestRepository))

                .tokenEndpoint(token -> token
                        .accessTokenResponseClient(selectedTokenResponseClient))

                .userInfoEndpoint(userInfo -> userInfo
                        .userService(customOAuth2UserService)
                        .oidcUserService(customOidcUserServiceForDpop))
        );

        // -----------------------------------------------------------------
        // E) 로그아웃
        // -----------------------------------------------------------------
        http.logout(logout -> logout
                .logoutUrl("/logout")
                .logoutSuccessHandler(customOidcLogoutSuccessHandler)
                .invalidateHttpSession(true)
                .clearAuthentication(true)
                .deleteCookies("JSESSIONID"));

        // -----------------------------------------------------------------
        // F) 보안 헤더 (CSP frame-ancestors + frameOptions)
        // -----------------------------------------------------------------
        String cspPolicy = frameAncestorsPolicy();
        log.info("✅ CSP(frame-ancestors) = {}", cspPolicy);

        http.headers(headers -> headers
                .frameOptions(frame -> frame.sameOrigin())
                .contentSecurityPolicy(csp -> csp.policyDirectives(cspPolicy)));

        // -----------------------------------------------------------------
        // G) 디버그/로깅 필터
        // -----------------------------------------------------------------
        http.addFilterBefore(requestLoggingFilter, UsernamePasswordAuthenticationFilter.class);
        http.addFilterBefore(corsLoggingFilter, UsernamePasswordAuthenticationFilter.class);
        http.addFilterAfter(securityContextLoggingFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    /*
     * -----------------------------
     * CORS 설정
     * -----------------------------
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        // ✅ 허용 Origin 목록: allowed-origins + web-ports 기반 자동 생성 통합
        List<String> origins = clientWebProperties.resolveOrigins(); // yml 기반으로 생성된 Origin 목록
        log.info("🔥 CORS allowedOrigins(from client.*): {}", origins); // 로그 출력
        configuration.setAllowCredentials(true);
        configuration.setAllowedOrigins(origins); // ✅ 정확히 일치하는 Origin만 허용
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")); // 허용 메서드
        configuration.setAllowedHeaders(
                Arrays.asList("Authorization", "Content-Type", "DPoP", "Cache-Control", "Pragma", "X-Requested-With"));// 허용 헤더(필요 시 좁히기)
        configuration.setExposedHeaders(List.of(
                "DPoP-Nonce", // DPoP 재요청용
                "WWW-Authenticate" // 인증 에러 처리
        ));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration); // 전체 경로에 적용

        return source;
    }

    /**
     * CSP(frame-ancestors) 용: 허용 Origin들
     */
    public String frameAncestorsPolicy() {
        List<String> origins = clientWebProperties.resolveOrigins(); // yml 기반으로 생성된 Origin 목록

        String joined = String.join(" ", origins);

        return joined.isBlank()
                ? "frame-ancestors 'self'"
                : "frame-ancestors 'self' " + joined;
    }


}
