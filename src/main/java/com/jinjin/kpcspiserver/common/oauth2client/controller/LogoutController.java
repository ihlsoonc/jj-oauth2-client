package com.jinjin.kpcspiserver.common.oauth2client.controller;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.net.URI;
import java.net.URISyntaxException;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpMethod;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.oauth2.client.registration.ClientRegistration;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.stereotype.Controller;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import com.jinjin.kpcspiserver.common.jwt.repository.RefreshRepository;


@Slf4j
@Controller
@AllArgsConstructor
public class LogoutController {

    private final RefreshRepository refreshRepository;  //refresh token 재발급 용

    private ClientRegistrationRepository clientRegistrationRepository;
	private final String AUTHORIZATION = "Authorization";
	private final String BEARER_PREFIX = "Bearer ";
	

    @PostMapping("/logout/{provider}")
    public ResponseEntity<?> logoutJinJin(@PathVariable String provider,
                                      @RequestHeader("Authorization") String accessToken, @RequestBody(required = false) Map<String, Object>  requestBody,
                                      HttpServletRequest request, HttpServletResponse response) {
        log.info("\n\n==================== OAuth2 로그아웃 처리 ======================");


        // Authorization 헤더 삭제
        response.setHeader("Authorization", "");  // 클라이언트 측에서 Authorization을 제거할 수 있도록 유도
        log.info("✅ Authorization 헤더 초기화 완료");

        // Refresh 쿠키 찾기
        String refreshToken = getCookieValue(request, "refresh");
        if (refreshToken == null && requestBody != null) {
            // 2️⃣ 쿠키에 없으면 요청 바디에서 refreshToken 찾기
            refreshToken = (String) requestBody.get("refresh_token");
            log.info("🟠 요청 바디에서 Refresh 토큰을 찾음: {}", refreshToken);
        }

        if (refreshToken != null) {
            // 3️⃣ Refresh 토큰 삭제
            refreshRepository.deleteByRefresh(refreshToken);
            log.info("✅ Refresh 토큰 삭제 완료: {}", refreshToken);
    
            // 4️⃣ Refresh 쿠키 삭제 (클라이언트에서 삭제됨)
            Cookie refreshCookie = new Cookie("refresh", null);
            refreshCookie.setHttpOnly(true);
            refreshCookie.setSecure(true);
            refreshCookie.setPath("/");
            refreshCookie.setMaxAge(0);  // 즉시 만료 처리
            response.addCookie(refreshCookie);
            log.info("✅ Refresh 쿠키 재설정 완료");
        } else {
            log.warn("⚠️ Refresh 쿠키 및 요청 바디에서 Refresh 토큰을 찾을 수 없습니다.");
        }
    
        // Authorization 헤더 삭제
        response.setHeader("Authorization", "");
        log.info("✅ Authorization 헤더 초기화 완료");
    
        // OAuth 로그아웃 처리
        if ("jinjin".equals(provider)) {
            logoutJinjin();
        } else if ("naver".equals(provider)) {
            return logoutNaver(accessToken);
        }
    
        log.info("✅ 로그아웃 성공");
        Map<String, Object> responseBody = new HashMap<>();
        responseBody.put("message", "로그아웃이 성공하였습니다.");
        responseBody.put("success", true);    
        return ResponseEntity.ok(responseBody);
    }

    public void logoutJinjin() {
        log.info("❌ jinjin oauth2 server 로그아웃이 아직 구현안됨");
    }


    /* 
     * 특정 쿠키 값을 가져오는 메서드
     */
    private String getCookieValue(HttpServletRequest request, String cookieName) {
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if (cookie.getName().equals(cookieName)) {
                    return cookie.getValue();
                }
            }
        }
        return null;
    }
        
   private ResponseEntity<?> logoutNaver(String accessToken) {
        Map<String, String> params = getNaverLogoutParams(accessToken);
        log.info("🔔 Naver 로그아웃 요청 파라미터: {}", params);
        RestTemplate restTemplate = new RestTemplate();
        try {
            URI uri = new URI("https://nid.naver.com/oauth2.0/token");

            // HTTP 헤더 설정
            HttpHeaders headers = new HttpHeaders();
            headers.set(AUTHORIZATION, BEARER_PREFIX + accessToken);
            headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

            // 요청 바디 설정 (MultiValueMap 사용)
            MultiValueMap<String, String> body = new LinkedMultiValueMap<>();
            body.setAll(getNaverLogoutParams(accessToken));

            // 요청 객체 생성 (body + headers)
            HttpEntity<MultiValueMap<String, String>> httpEntity = new HttpEntity<>(body, headers);

            // 요청 실행 (responseType을 Map.class로 설정)
            ResponseEntity<Map> response = restTemplate.exchange(uri, HttpMethod.POST, httpEntity, Map.class);

            log.info("✅ 네이버 로그아웃 응답 코드: {}", response.getStatusCode());
            log.info("✅ 네이버 로그아웃 응답 본문: {}", response.getBody());
            
            if (!response.getStatusCode().is2xxSuccessful()) { // ✅ 올바른 코드

                log.info("✅ 네이버 로그아웃 오류 발생");
                Map<String, Object> responseBody = new HashMap<>();
                responseBody.put("message", "로그아웃 오류.");
                responseBody.put("success", false);    
            }

        } catch (HttpClientErrorException e) {
            log.error("🚨 네이버 로그아웃 요청 실패: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            return ResponseEntity.status(e.getStatusCode()).body(e.getResponseBodyAsString());
        } catch (URISyntaxException e) {
            log.error("🚨 URI 형식 오류: {}", e.getMessage());
            return ResponseEntity.badRequest().body("잘못된 URI 형식입니다.");
        } catch (Exception e) {
            log.error("🚨 네이버 로그아웃 중 예상치 못한 오류 발생: {}", e.getMessage(), e);
            return ResponseEntity.internalServerError().body("네이버 로그아웃 중 오류 발생: " + e.getMessage());
        }
                            
        log.info("✅ 네이버 로그아웃 성공");
        Map<String, Object> responseBody = new HashMap<>();
        responseBody.put("message", "로그아웃이 성공하였습니다.");
        responseBody.put("success", true);    
        return ResponseEntity.ok(responseBody);

    }

    private Map<String, String> getNaverLogoutParams(String accessToken) {
        ClientRegistration naverClient = clientRegistrationRepository.findByRegistrationId("naver");

        if (naverClient == null) {
            throw new IllegalStateException("Naver client registration not found");
        }

        Map<String, String> naverLogoutParams = new HashMap<>();
        naverLogoutParams.put("client_id", naverClient.getClientId());
        naverLogoutParams.put("client_secret", naverClient.getClientSecret());
        naverLogoutParams.put("grant_type", "delete");
        naverLogoutParams.put("access_token", accessToken);
        naverLogoutParams.put("service_provider", "NAVER");

        return naverLogoutParams;
    }
}
