package com.jinjin.oauth2client.dpop;

import java.nio.charset.StandardCharsets;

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
    private RestClient tokenRestClient(DpopProofService dpopProofService, ECKey dpopEcJwk) {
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

                    // ✅ 이 RestClient가 실제로 호출되는지 확인 로그
                    String grantType = tryExtractGrantType(body);
                    log.info("🔍🔍🔍 [DPoP][RestClient] intercepted | {} {} | tokenEndpoint={} | grant_type={}",
                            request.getMethod(), path, isTokenEndpoint, grantType);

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

    // body에서 grant_type만 안전 추출 (로그용)
    private String tryExtractGrantType(byte[] body) {
        if (body == null || body.length == 0) return "-";
        try {
            String s = new String(body, StandardCharsets.UTF_8);
            // 폼 인코딩: grant_type=refresh_token&...
            int idx = s.indexOf("grant_type=");
            if (idx < 0) return "-";
            int start = idx + "grant_type=".length();
            int end = s.indexOf("&", start);
            if (end < 0) end = s.length();
            return s.substring(start, end);
        } catch (Exception e) {
            return "parse_fail";
        }
    }

    /** ✅ authorization_code 토큰 교환용 */
    @Bean
    public OAuth2AccessTokenResponseClient<OAuth2AuthorizationCodeGrantRequest> dpopAuthCodeTokenClient(
            DpopProofService dpopProofService, ECKey dpopEcJwk
    ) {
        RestClientAuthorizationCodeTokenResponseClient client =
                new RestClientAuthorizationCodeTokenResponseClient();

        client.setRestClient(tokenRestClient(dpopProofService, dpopEcJwk));
        log.info("🔍 [DPoP] dpopAuthCodeTokenClient wired (RestClientAuthorizationCodeTokenResponseClient)");
        return client;
    }

    /** ✅ refresh_token 재발급용 */
    @Bean
    public OAuth2AccessTokenResponseClient<OAuth2RefreshTokenGrantRequest> dpopRefreshTokenClient(
            DpopProofService dpopProofService, ECKey dpopEcJwk
    ) {
        RestClientRefreshTokenTokenResponseClient client =
                new RestClientRefreshTokenTokenResponseClient();

        client.setRestClient(tokenRestClient(dpopProofService, dpopEcJwk));
        log.info("🔍 [DPoP] dpopRefreshTokenClient wired (RestClientRefreshTokenTokenResponseClient)");
        return client;
    }
}
