package com.jinjin.kpcspiserver.common.oauth2client.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.http.*;
import org.springframework.security.oauth2.client.registration.ClientRegistration;
import org.springframework.stereotype.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import com.jinjin.kpcspiserver.common.oauth2client.repository.HttpCookieOAuth2AuthorizationRequestRepository;
import com.jinjin.kpcspiserver.common.oauth2client.config.SocialClientRegistration;
import com.jinjin.kpcspiserver.common.oauth2client.repository.HttpCookieOAuth2AuthorizationRequestRepository.CookieUtils;
import com.nimbusds.oauth2.sdk.util.StringUtils;

import java.io.IOException;
import java.net.URI;
import java.util.Map;
import java.util.UUID;


@Slf4j
@Controller
@AllArgsConstructor
public class WebLoginController {

    private final SocialClientRegistration socialClientRegistration;

    @GetMapping("/login/{provider}")
    public ResponseEntity<Void> oauth2LoginByProvider(
            @PathVariable String provider,
            @RequestParam(value = "redirect_uri", required = false) String redirectUri,
            HttpServletRequest request,HttpServletResponse response) throws IOException {
        log.info("\n\n==================== OAuth2 로그인 요청 시작: {} =======================", provider);
        if (redirectUri != null) {
            log.info("✅ redirectUri URL(쿠키에 저장): {}", redirectUri);

            if (StringUtils.isNotBlank(redirectUri)) {
                CookieUtils.addCookie(response, HttpCookieOAuth2AuthorizationRequestRepository.REDIRECT_URI_PARAM_COOKIE_NAME, redirectUri, 180);
            }

        }

        // ✅ 해당 provider에 대한 ClientRegistration 객체 가져오기
        ClientRegistration clientRegistration = getClientRegistration(provider);
        if (clientRegistration == null) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "❌Invalid OAuth2 provider: " + provider);
            return null;  // 중요: 에러 응답 후 메서드 종료
        }
        
        // ✅ CSRF 보호 및 상태 관리용 랜덤 state 값 생성
        String state = UUID.randomUUID().toString();
        String authorizationUri = "/oauth2/authorization/" + provider;

        HttpHeaders headers = new HttpHeaders();
        headers.add("Access-Control-Allow-Origin", "*");
        headers.add("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        headers.add("Access-Control-Allow-Headers", "Content-Type, Authorization");
        headers.setLocation(URI.create(authorizationUri));

        return ResponseEntity.status(HttpStatus.FOUND)
                .location(URI.create(authorizationUri))
                .build();
    } 

    /**
     * OAuth2 Provider에 따른 ClientRegistration 반환
     */
    private ClientRegistration getClientRegistration(String provider) {
        switch (provider.toLowerCase()) {
            case "jinjin":
                return (ClientRegistration) socialClientRegistration.jinjinClientRegistration();
            case "naver":
                return (ClientRegistration) socialClientRegistration.naverClientRegistration();
            default:
                return null;
        }
    }


}


