


 package com.jinjin.kpcspiserver.config;

import org.springframework.core.env.Environment;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.authentication.logout.LogoutFilter;
import org.springframework.security.web.authentication.logout.LogoutSuccessHandler;
import org.springframework.security.web.server.authentication.logout.ServerLogoutSuccessHandler;
import org.springframework.security.web.servlet.util.matcher.MvcRequestMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.servlet.handler.HandlerMappingIntrospector;

// oAuth2 client
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.client.oidc.web.logout.OidcClientInitiatedLogoutSuccessHandler;
import org.springframework.security.oauth2.client.oidc.web.server.logout.OidcClientInitiatedServerLogoutSuccessHandler;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
// import org.springframework.security.oauth2.client.registration.ReactiveClientRegistrationRepository;
import org.springframework.security.oauth2.client.web.AuthorizationRequestRepository;
import org.springframework.security.oauth2.core.endpoint.OAuth2AuthorizationRequest;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import com.jinjin.kpcspiserver.common.oauth2client.config.CustomClientRegistrationRepository;
import com.jinjin.kpcspiserver.common.oauth2client.repository.HttpCookieOAuth2AuthorizationRequestRepository;
import com.jinjin.kpcspiserver.common.oauth2client.service.CustomOAuth2UserService;
import com.jinjin.kpcspiserver.common.oauth2client.service.CustomOidcUserService;

// Filter
import com.jinjin.kpcspiserver.common.filter.CustomLogoutFilter;
import com.jinjin.kpcspiserver.common.filter.JWTFilter;
import com.jinjin.kpcspiserver.common.filter.RequestLoggingFilter;
import com.jinjin.kpcspiserver.common.filter.SecurityContextLoggingFilter;


import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@AllArgsConstructor
@Configuration
@EnableWebSecurity
// @AllArgsConstructor
public class SecurityConfig {

    // Environment: 애플리케이션의 환경 정보 객체, 설정 파일(application.properties 등)의 값을 읽어올 수 있음
    private final Environment environment;

    // client web이 서버와 다른 port엣 실행되는 경우 port설정
    private final ClientProperties clientProperties;

    // permitAll path의 정의
    private final SecurityProperties securityProperties;

    // oAuth2Login 성공 후 호출 서비스(네이버 등)
    private final CustomOAuth2UserService customOAuth2UserService;
    // oAuth2 login 성공 후 호출 서비스(jinjin)
    private final CustomOidcUserService customOidcUserService;
    // oAhth2 client registration정보용 repository
    private final CustomClientRegistrationRepository CustomClientRegistrationRepository;

    private final  AuthenticationSuccessHandler customSuccessHandler;
    private final  OAuth2AuthorizedClientService customAuthorizedClientService;
    private final  JWTFilter jwtfilter;
    private final  CustomLogoutFilter customLogoutFilter;
    // private ReactiveClientRegistrationRepository clientRegistrationRepository;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, MvcRequestMatcher.Builder mvc) throws Exception {
        String serverPortStr = environment.getProperty("server.port", "8080"); // 'server.port' 값을 가져오고 기본값은 8080으로 설정
        int serverPort = Integer.parseInt(serverPortStr); // 문자열을 정수로 변환
        String cspPolicy = String.format("frame-ancestors 'self' http://localhost:%d", serverPort); //iframe정책 설정용

        // 비활성화 설정
        http.csrf(AbstractHttpConfigurer::disable)      // CSRF 보호 비활성화
            .httpBasic(AbstractHttpConfigurer::disable)     // HTTP Basic 인증 비활성화
            .formLogin(AbstractHttpConfigurer::disable);       // Form-based 로그인 비활성화
        log.info("🚫 CSRF 보호 비활성화");
        log.info("🚫 HTTP Basic 인증 비활성화");
        log.info("🚫 폼 로그인 비활성화");

        // CORS 설정
        http.cors(cors -> cors.configurationSource(request -> {
            CorsConfiguration configuration = new CorsConfiguration();
            List<String> allowedOrigins;
            try {
                allowedOrigins = clientProperties.getWebPorts().stream()   //client web port
                    .map(port -> "http://localhost:" + port)
                    .collect(Collectors.toList());
            } catch (NullPointerException e) {
                allowedOrigins = Collections.emptyList(); // 문제 발생시 빈 리스트로 대체
            }
            // log.info("🔥 CORS allowedOrigins: {}", allowedOrigins);
            configuration.setAllowedOrigins(allowedOrigins);
            configuration.setAllowedMethods(Collections.singletonList("*")); // 모든 HTTP 메서드 허용
            configuration.setAllowCredentials(true); // 쿠키 및 인증 정보 포함 허용
            configuration.setAllowedHeaders(Collections.singletonList("*")); // 모든 헤더 허용
            configuration.setMaxAge(3600L); // 옵션 요청(Preflight) 캐싱 시간 설정 (3600초 = 1시간)
            configuration.setExposedHeaders(Arrays.asList("Authorization")); // 클라이언트에 노출할 헤더 설정
            return configuration; 
        }));

        // application.yml에서 읽어온 경로를 permitAll 처리
        http.authorizeHttpRequests(authorize -> {
            
            securityProperties.getPermitAllPaths().forEach(path -> {
                authorize.requestMatchers(path).permitAll();
                log.info("✅ Permit all path {}", path);
            });
            // 그 외 모든 요청은 인증 필요
            authorize.anyRequest().authenticated(); 
            log.info("🔹 그외 모든 요청은 인증 필요");
        });
        

        // 세션 관리 설정 (stateless로)
        http.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));

        // oAuth2 client login설정
        http
        .oauth2Login(oauth2 -> oauth2
            .loginPage("/login")
            .clientRegistrationRepository(CustomClientRegistrationRepository.clientRegistrationRepository())        // Client 등록 저장소 설정
            .authorizedClientService(customAuthorizedClientService)                                                 //인증 클라이언트 서비스 설정 :로그인 성공 후, 인증 정보를 저장/관리하는 서비스
            .successHandler(customSuccessHandler)                                                                   // 로그인 성공 핸들러 설정 :로그인 성공 후 실행할 로직 (토큰발급 등)
            .authorizationEndpoint(endpoint ->                                                                      // Authorization 요청 저장소 설정 : 인증 요청 정보를 쿠키에 저장하는 설정
                endpoint.authorizationRequestRepository(httpCookieOAuth2AuthorizationRequestRepository())
            )
            .userInfoEndpoint(userInfo -> userInfo                                                                  // 로그인 후 사용자 정보 가져오기 설정
                .userService(customOAuth2UserService)                                                                   // 일반 OAuth2 로그인 처리
                .oidcUserService(customOidcUserService)                                                                 // OIDC 로그인 처리
            )
        );

        http
        .logout(logout -> logout
                    .logoutSuccessHandler( oidcLogoutSuccessHandler(null)));

            // .logoutSuccessHandler((LogoutSuccessHandler) oidcLogoutSuccessHandler(clientRegistrationRepository)));

        // 보안 헤더 설정
        http.headers(headers -> headers
                // 동일 출처에서만 iframe 허용,오래된 브라우저와의 호환성을 위해 필요
                .frameOptions(frameOptions -> frameOptions.sameOrigin()) 
                .contentSecurityPolicy(csp -> csp.policyDirectives(cspPolicy))
        );

        // JWT 인증 필터 (로그인 이후의 요청을 처리하기 위한 필터)
        http.addFilterBefore(jwtfilter, UsernamePasswordAuthenticationFilter.class);

        http.addFilterBefore(customLogoutFilter, LogoutFilter.class);
        // 로깅을 위한 필터
        http.addFilterBefore(new RequestLoggingFilter(), UsernamePasswordAuthenticationFilter.class);
        http.addFilterBefore(new SecurityContextLoggingFilter(), UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    // MVC 요청 매처 빌더 등록
    @Bean
    public MvcRequestMatcher.Builder mvc(HandlerMappingIntrospector introspector) {
        return new MvcRequestMatcher.Builder(introspector);
    }

    // BCrypt 비밀번호 인코더 빈 등록
    @Bean
    public BCryptPasswordEncoder bCryptPasswordEncoder() {
        return new BCryptPasswordEncoder();
    }

    //OAuth2AuthorizationRequest를 cookie에 저장(세션에 있는 정보가 login후 참조 불가능으로 저장 후 참조용용)
    @Bean
    public AuthorizationRequestRepository<OAuth2AuthorizationRequest> httpCookieOAuth2AuthorizationRequestRepository() {
        return new HttpCookieOAuth2AuthorizationRequestRepository();
    }

    // @Bean
    // private ServerLogoutSuccessHandler oidcLogoutSuccessHandler(ReactiveClientRegistrationRepository clientRegistrationRepository2) {
    //     OidcClientInitiatedServerLogoutSuccessHandler oidcLogoutSuccessHandler =
    //             new OidcClientInitiatedServerLogoutSuccessHandler(this.clientRegistrationRepository);

	// 	// Sets the location that the End-User's User Agent will be redirected to
	// 	// after the logout has been performed at the Provider
	// 	oidcLogoutSuccessHandler.setPostLogoutRedirectUri("{baseUrl}");

	// 	return oidcLogoutSuccessHandler;
	// }

    @Bean
    public LogoutSuccessHandler oidcLogoutSuccessHandler(ClientRegistrationRepository clientRegistrationRepository) {
        log.info("oidcLogoutSuccessHandler() 호출됨");
    
        OidcClientInitiatedLogoutSuccessHandler handler = new OidcClientInitiatedLogoutSuccessHandler(clientRegistrationRepository);
        String postLogoutRedirectUri = "http://localhost:3000/kpcmain";  // 여기에 원하는 주소 설정
        handler.setPostLogoutRedirectUri(postLogoutRedirectUri);
    
        log.debug("PostLogoutRedirectUri 설정 완료: {}", postLogoutRedirectUri);
    
        return handler;
    }
    

}




                        



 
