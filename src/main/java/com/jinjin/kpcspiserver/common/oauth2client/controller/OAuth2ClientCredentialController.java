package com.jinjin.kpcspiserver.common.oauth2client.controller;


import org.springframework.http.*;
import org.springframework.security.oauth2.client.registration.ClientRegistration;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import com.jinjin.kpcspiserver.common.oauth2client.config.SocialClientRegistration;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.Map;

/* 서버<-> 서버간 client_credential을 통한 토큰 조회, oauth server에 해당 client의 grant_type에 client_credential이 있어야 하고, scope에 read가 있어야 함. */
/* 이를 통해  Client는 항상 새로운 Access Token을 발급받을 수 있어  Refresh Token이 불필요.
*/
@RestController
@Slf4j
@AllArgsConstructor
public class OAuth2ClientCredentialController {

    private final RestTemplate restTemplate = new RestTemplate();
    private final SocialClientRegistration socialClientRegistration;
    @GetMapping("/client-credentials")
    public ResponseEntity<String> requestClientCredentialsToken() {


        // 1️⃣ OAuth2 클라이언트 등록 정보 가져오기
        ClientRegistration clientRegistration = (ClientRegistration) socialClientRegistration.jinjinClientRegistration();
        String clientId = clientRegistration.getClientId();
        String clientSecret = clientRegistration.getClientSecret();
        String tokenUri = clientRegistration.getProviderDetails().getTokenUri();


        log.info("\n\n🔹 OAuth2 Client Credentials 요청 시작 (client_id: {}, token_uri: {})", clientId, tokenUri);

        // 1️⃣ HTTP 요청 헤더 생성
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);
        headers.setBasicAuth(clientId, clientSecret);  // ✅ Basic Auth (client_id, client_secret)

        // 2️⃣ HTTP 요청 Body 설정 (grant_type=client_credentials)
        MultiValueMap<String, String> body = new LinkedMultiValueMap<>();
        body.add("grant_type", "client_credentials");  // ✅ Client Credentials 방식 요청
        body.add("scope", "read");  // ✅ 요청하는 Scope

        HttpEntity<MultiValueMap<String, String>> request = new HttpEntity<>(body, headers);

        log.info("🔹 Access Token 요청 시작 (token_uri: {})", tokenUri);
        log.info("🔹 요청 헤더: {}", headers);
        log.info("🔹 요청 Body: {}", body);

        // 3️⃣ Access Token 요청
        ResponseEntity<Map> response;
        try {
            response = restTemplate.exchange(tokenUri, HttpMethod.POST, request, Map.class);
        } catch (Exception e) {
            log.error("❌ Access Token 요청 실패: {}", e.getMessage(), e);
            return ResponseEntity.badRequest().body("Access Token 요청 실패: " + e.getMessage());
        }

        // 4️⃣ 응답 상태 확인
        if (!response.getStatusCode().is2xxSuccessful()) {
            log.error("❌ Access Token 요청 실패 (HTTP 상태 코드: {})", response.getStatusCode());
            return ResponseEntity.badRequest().body("Access Token 요청 실패 (HTTP 상태 코드: " + response.getStatusCode() + ")");
        }

        // 5️⃣ 응답 본문 확인
        Map<String, Object> tokenResponse = response.getBody();
        if (tokenResponse == null || !tokenResponse.containsKey("access_token")) {
            log.error("❌ Access Token 응답이 비어 있음");
            return ResponseEntity.badRequest().body("Access Token을 받을 수 없습니다.");
        }

        // 6️⃣ Access Token 및 Refresh Token 정보 로깅 (보안상 주의)
        String accessToken = (String) tokenResponse.get("access_token");

        log.info("\n✅ Access Token 요청 성공");
        log.info("🔹 Access Token: {}", accessToken);
        log.info("🔹 Token Type: {}", tokenResponse.get("token_type"));
        log.info("🔹 Expires In: {}", tokenResponse.get("expires_in"));
        log.info("🔹 Scope: {}", tokenResponse.get("scope"));


        return ResponseEntity.ok("Access Token: " + accessToken);
    }
}
// 응답
// 2025-02-22T17:07:15.622+09:00  INFO 29268 --- [oauth2session] [nio-9005-exec-3] c.j.o.controller.OAuth2ClientController  : 🔹 Access Token: eyJraWQiOiI2ZTQ5MmM5Yy1hNTg3LTRjNTMtYmY0Zi00YTk0MWI0MDAwZWUiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJmNDk3MGViMS0yYWMwLTRkYTAtOGI2YS1iM2E2Y2Y3NTJkZTgiLCJhdWQiOiJmNDk3MGViMS0yYWMwLTRkYTAtOGI2YS1iM2E2Y2Y3NTJkZTgiLCJuYmYiOjE3NDAyMTE2MzUsInNjb3BlIjpbInJlYWQiXSwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo5MDAzIiwiZXhwIjoxNzQwMjExOTM1LCJpYXQiOjE3NDAyMTE2MzUsImp0aSI6ImIxOWVhZGEwLWE2MjItNDQwYS1iNTcyLTBlMjcwNGQyNGUwNSJ9.yBZQ1jk2nUZgJKspoX-NbzGvawC30HzTEWHLvieZGeae-yV-zDiDL_yhjkdz0g3y2DqGwfQYZuSEHy7ORlabat2NgwRxsuKo9g4RS6Z1lirA06ssTF-dtpwqhfk6GGZcCLxRnvDfZueEDrDr_k8OZO3ONAl3h4XNzZQkoLx0NaSCEetP3BkUx98CJMLbIzH_rfGA2lm3KcJr6k7fkaNJ2nQLLiaiguwJta9tXNnPA3zYz1l5Kxl1Gm-NfitMLCJ4joy1_-9_Vn_udiH5P1AW-qtXATYd27LARHXcAuvIggFUSvZcfX4iRB7q9YyiBb1Wgm6vaJPLqqGAg6H-65cIeg
// 2025-02-22T17:07:15.622+09:00  INFO 29268 --- [oauth2session] [nio-9005-exec-3] c.j.o.controller.OAuth2ClientController  : 🔹 Refresh Token: 없음
// 2025-02-22T17:07:15.622+09:00  INFO 29268 --- [oauth2session] [nio-9005-exec-3] c.j.o.controller.OAuth2ClientController  : 🔹 Token Type: Bearer
// 2025-02-22T17:07:15.622+09:00  INFO 29268 --- [oauth2session] [nio-9005-exec-3] c.j.o.controller.OAuth2ClientController  : 🔹 Expires In: 299
// 2025-02-22T17:07:15.622+09:00  INFO 29268 --- [oauth2session] [nio-9005-exec-3] c.j.o.controller.OAuth2ClientController  : 🔹 Scope: read