package com.jinjin.oauth2client.dpop;

import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.stream.Collectors;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.converter.FormHttpMessageConverter;
import org.springframework.security.oauth2.client.endpoint.OAuth2AccessTokenResponseClient;
import org.springframework.security.oauth2.client.endpoint.OAuth2AuthorizationCodeGrantRequest;
import org.springframework.security.oauth2.client.endpoint.OAuth2RefreshTokenGrantRequest;
import org.springframework.security.oauth2.client.endpoint.RestClientAuthorizationCodeTokenResponseClient;
import org.springframework.security.oauth2.client.endpoint.RestClientRefreshTokenTokenResponseClient;
import org.springframework.security.oauth2.client.http.OAuth2ErrorResponseErrorHandler;
import org.springframework.security.oauth2.core.http.converter.OAuth2AccessTokenResponseHttpMessageConverter;
import org.springframework.web.client.RestClient;

import com.nimbusds.jose.jwk.ECKey;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Configuration
public class DpopTokenClientConfig64 {

    /**
     * ✅ 토큰 엔드포인트 호출 전용 RestClient
     * - /oauth2/token + POST 일 때만 DPoP 부착
     * - body에서 grant_type을 추출해 auth_code/refresh 구분 로그
     */
    private RestClient dpopTokenRestClient(DpopProofService dpopProofService, ECKey dpopEcJwk) {
        return RestClient.builder()
                .messageConverters(converters -> {
                    converters.clear();
                    converters.add(new FormHttpMessageConverter());
                    converters.add(new OAuth2AccessTokenResponseHttpMessageConverter());
                })
                .defaultStatusHandler(new OAuth2ErrorResponseErrorHandler())
                .requestInterceptor((request, body, execution) -> {

                    String path = (request.getURI().getPath() != null) ? request.getURI().getPath() : "";
                    boolean isTokenEndpoint = path.endsWith("/oauth2/token");
                    boolean isPost = request.getMethod() == HttpMethod.POST;

                    String bodyLog = prettyPrintFormBody(body);

                    log.info("""
                        🔍🔍🔍 [DPoP][RestClient intercepted]
                        → {} {}
                        → body: {}
                        """, request.getMethod(), request.getURI(), bodyLog);
                    // ✅ 이 RestClient가 실제로 호출되는지 확인 로그
                    if (isTokenEndpoint && isPost) {
                        String htu = request.getURI().toString(); // 예: http://localhost:9002/oauth2/token
                        String dpop = dpopProofService.createProof(dpopEcJwk, htu, "POST");

                        // ✅ 덮어쓰기(확실히 붙이기)
                        request.getHeaders().set("DPoP", dpop);

                    }

                    return execution.execute(request, body);
                })
                .build();
    }


    /** ✅ authorization_code 토큰 교환용 */
    @Bean
    public OAuth2AccessTokenResponseClient<OAuth2AuthorizationCodeGrantRequest> dpopAuthCodeTokenClient(
            DpopProofService dpopProofService, ECKey dpopEcJwk
    ) {
        RestClientAuthorizationCodeTokenResponseClient client =
                new RestClientAuthorizationCodeTokenResponseClient();

        client.setRestClient(dpopTokenRestClient(dpopProofService, dpopEcJwk));
        log.info("🔍 [DPoP] dpopAuthCodeTokenClient wired (RestClientAuthorizationCodeTokenResponseClient)");
        return client;
    }

    /** ✅ refresh_token 그랜트로 access token재발급 */
    @Bean
    public OAuth2AccessTokenResponseClient<OAuth2RefreshTokenGrantRequest> dpopRefreshTokenClient(
            DpopProofService dpopProofService, ECKey dpopEcJwk
    ) {
        RestClientRefreshTokenTokenResponseClient client =
                new RestClientRefreshTokenTokenResponseClient();

        client.setRestClient(dpopTokenRestClient(dpopProofService, dpopEcJwk));
        log.info("🔍 [DPoP] dpopRefreshTokenClient wired (RestClientRefreshTokenTokenResponseClient)");
        return client;
    }
    
    private String prettyPrintFormBody(byte[] body) {
    if (body == null || body.length == 0) return "(empty)";

    try {
        String s = new String(body, StandardCharsets.UTF_8);

        return Arrays.stream(s.split("&"))
                .map(pair -> {
                    String[] kv = pair.split("=", 2);
                    String key = kv[0];
                    String value = (kv.length > 1) ? kv[1] : "";

                    // ✅ URL decode 추가
                    String decodedValue;
                    try {
                        decodedValue = URLDecoder.decode(value, StandardCharsets.UTF_8);
                    } catch (Exception e) {
                        decodedValue = value;
                    }

                    // 🔐 민감정보 마스킹
                    if ("client_secret".equalsIgnoreCase(key)
                            || "refresh_token".equalsIgnoreCase(key)
                            || "code".equalsIgnoreCase(key)) {
                        decodedValue = mask(decodedValue);
                    }

                    return key + "=" + decodedValue;
                })
                .collect(Collectors.joining("\n  ", "\n  ", ""));

            } catch (Exception e) {
                return "(parse_fail)";
            }
    }

    private String mask(String value) {
        if (value == null || value.length() < 6) return "***";
        return value.substring(0, 3) + "..." + value.substring(value.length() - 3);
    }
}