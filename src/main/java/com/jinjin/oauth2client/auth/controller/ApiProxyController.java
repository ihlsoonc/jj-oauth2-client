package com.jinjin.oauth2client.auth.controller;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Locale;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.client.OAuth2AuthorizeRequest;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClient;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientManager;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.client.endpoint.OAuth2AccessTokenResponseClient;
import org.springframework.security.oauth2.client.endpoint.OAuth2RefreshTokenGrantRequest;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.util.StreamUtils;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.reactive.function.client.WebClient;

import com.jinjin.oauth2client.dpop.DpopEnableProperties;
import com.jinjin.oauth2client.dpop.DpopProofService;
import com.nimbusds.jose.JWSHeader;
import com.nimbusds.jose.jwk.ECKey;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import reactor.core.publisher.Mono;
import reactor.core.scheduler.Schedulers;

@Slf4j
@RestController
@RequiredArgsConstructor
public class ApiProxyController {

    private final WebClient webClient;  // RS(9003)로 프록시 호출할 HTTP 클라이언트.
    private final DpopProofService dpopProofService;    // DPoP proof(JWT) 생성기
    private final DpopEnableProperties dpopEnableProperties;    // DPoP 사용 여부 설정값.
    private final ECKey dpopEcJwk;  // DPoP proof 서명에 사용할 EC 개인키(JWK).
    private final OAuth2AuthorizedClientManager authorizedClientManager;    // authorize/refresh 수행하는 엔진.
    private final OAuth2AuthorizedClientService authorizedClientService;    // DB/세션에 저장된 authorized client 로드/저장.
    private final ClientRegistrationRepository clientRegistrationRepository;    // client registration(jinjin) 조회.
    private final OAuth2AccessTokenResponseClient<OAuth2RefreshTokenGrantRequest> dpopRefreshTokenClient;   // refresh_token 요청 시 DPoP 헤더 붙여 토큰 발급받는 커스텀 클라이언트.

    private static final String RS_BASE = "http://localhost:9003";  // 리소스 서버 베이스 UR

    @RequestMapping(value = "/api/**", method = {
            RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT,
            RequestMethod.DELETE, RequestMethod.PATCH
    })
    public Mono<ResponseEntity<byte[]>> proxy(HttpServletRequest request) {
        long start = System.currentTimeMillis();

        Authentication principal = SecurityContextHolder.getContext().getAuthentication();  // 현재 요청의 로그인 사용자(인증 객체) 가져옴.
        if (principal == null) {
            return Mono.just(ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("No authentication".getBytes(StandardCharsets.UTF_8)));
        }

        String incomingUri = request.getRequestURI();
        String query = request.getQueryString();
        String targetUri = RS_BASE + incomingUri + (query != null ? "?" + query : "");
        HttpMethod method = HttpMethod.valueOf(request.getMethod());

        //  (핵심) authorize는 여기서 먼저(요청 스레드) 실행
        OAuth2AuthorizedClient client = authorizeClient(principal);
        if (client == null || client.getAccessToken() == null) {
            log.warn("❌ OAuth2AuthorizedClient 또는 AccessToken 없음");
            return Mono.just(ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("No authorized client".getBytes(StandardCharsets.UTF_8)));
        }

        return Mono.fromCallable(() -> {
            byte[] body = StreamUtils.copyToByteArray(request.getInputStream());    // request body를 blocking으로 읽어서 byte[]로 만듦.
            return body;
        }).subscribeOn(Schedulers.boundedElastic())
                .flatMap(bodyBytes -> callResourceServer(request, client, targetUri, method, bodyBytes, start)
                        .flatMap(resp -> {
                            if (resp.getStatusCode() == HttpStatus.UNAUTHORIZED) {
                                log.warn("❌ RS 401 발생 → 다시 authorize 후 1회 재시도");

                                //  재 authorize도 스레드 이동 없이 동기 호출
                                OAuth2AuthorizedClient refreshed = authorizeClient(principal);
                                if (refreshed == null || refreshed.getAccessToken() == null) {
                                    return Mono.just(resp);
                                }

                                return callResourceServer(request, refreshed, targetUri, method, bodyBytes, start);
                            }
                            return Mono.just(resp);
                        }))
                .doOnError(e -> log.error("❌ Proxy 처리 중 오류 발생", e))
                .doFinally(signal -> {
                    long total = System.currentTimeMillis() - start;
                });
    }

    /**
     * authorize() 호출 지점
     * - 기존 저장소(DB)에서 먼저 existing을 로드해 "재사용/교체/신규"를 판정 로그로 남김
     * - authorize()는 1번만 호출 (불필요한 /oauth2/token 재호출 방지)
     */
    private OAuth2AuthorizedClient authorizeClient(Authentication principal) {

        final String regId = "jinjin";
        final String principalName = principal.getName();

        //  0) DB(authorized_client 테이블)에서 기존 토큰이 있었는지 먼저 확인
        OAuth2AuthorizedClient existing = authorizedClientService.loadAuthorizedClient(regId, principalName);
        logAuthorizedClient(existing, "[EXISTING]");

        //  1) authorize 1회 호출 (필요 시 내부적으로 refresh 수행)
        OAuth2AuthorizeRequest authz = OAuth2AuthorizeRequest
                .withClientRegistrationId(regId)
                .principal(principal)
                .build();

        OAuth2AuthorizedClient result = authorizedClientManager.authorize(authz);

        if (result == null) {
            log.warn("❌ authorize() 결과가 null 입니다. principal={}", principalName);
            return null;
        }
        if (result.getAccessToken() == null) {
            log.warn("❌ AccessToken 없음. clientRegistrationId={} principal={}",
                    result.getClientRegistration().getRegistrationId(), principalName);
            return result;
        }

        //  2) 결과 토큰 로그(typ/cnf 포함)
        logAuthorizedClient(result, "[RESULT]");

        //  3) 결론 로그(신규/재사용/교체)
        logAuthorizeDecision(existing, result, principalName);

        //  (핵심) 결과 토큰이 cnf=null 이면 "내 DPoP refresh 클라이언트"로 강제 재발급
        if (isCnfMissing(result.getAccessToken().getTokenValue())) {
            log.warn("❌ [BFF] cnf missing on RESULT token → force refresh via dpopRefreshTokenClient");
            OAuth2AuthorizedClient forced = forceRefreshWithDpop(regId, principal, result);
            if (forced != null) {
                logAuthorizedClient(forced, "[FORCED]");
                return forced;
            }

            //  4) TTL 로그 (중복 제거)
            Instant now = Instant.now();
            Instant exp = result.getAccessToken().getExpiresAt();
            if (exp != null) {
                long remainingSec = Duration.between(now, exp).toSeconds();
                log.info("📌 AccessToken timing | now={} | exp={} | remaining={}s | principal={}",
                        now, exp, remainingSec, principalName);

                if (remainingSec <= 0) {
                    log.warn("❌ AccessToken 만료됨 ({}s ago) principal={}", -remainingSec, principalName);
                } else if (remainingSec <= 60) {
                    log.warn("❌ AccessToken 만료 임박 ({}s 남음) principal={}", remainingSec, principalName);
                }
            } else {
                log.warn("❌ AccessToken expiresAt=null principal={}", principalName);
            }
            if (result == null || result.getAccessToken() == null) {
                log.warn("❌ authorize() failed result={} principal={}", result, principalName);
                return result;
            }

        }

        return result;
    }

    private OAuth2AuthorizedClient forceRefreshWithDpop(
            String regId,
            Authentication principal,
            OAuth2AuthorizedClient current) {
        try {
            if (current.getRefreshToken() == null) {
                log.warn("❌ [BFF] no refresh_token. cannot force refresh.");
                return null;
            }

            //  ClientRegistration 조회
            var reg = clientRegistrationRepository.findByRegistrationId(regId);
            if (reg == null) {
                log.warn("❌ [BFF] ClientRegistration not found. regId={}", regId);
                return null;
            }

            //  refresh grant request 생성
            OAuth2RefreshTokenGrantRequest grantRequest = new OAuth2RefreshTokenGrantRequest(reg,
                    current.getAccessToken(), current.getRefreshToken());

            //  여기서 dpopRefreshTokenClient를 호출 → 네 RestClient 인터셉터가 반드시 실행되어 DPoP 헤더가 붙음
            var tokenResponse = dpopRefreshTokenClient.getTokenResponse(grantRequest);

            //  새 authorized client 구성
            OAuth2AuthorizedClient refreshed = new OAuth2AuthorizedClient(
                    reg,
                    current.getPrincipalName(),
                    tokenResponse.getAccessToken(),
                    tokenResponse.getRefreshToken() != null ? tokenResponse.getRefreshToken()
                            : current.getRefreshToken());

            //  저장(다음부터 loadAuthorizedClient에서 최신 토큰 사용)
            authorizedClientService.saveAuthorizedClient(refreshed, principal);

            log.info("🔑 [BFF] force refresh success. accessToken.exp={} hasRefreshToken={}",
                    refreshed.getAccessToken().getExpiresAt(),
                    refreshed.getRefreshToken() != null);

            return refreshed;
        } catch (Exception e) {
            log.error("❌ [BFF] force refresh failed", e);
            return null;
        }
    }

    private void logAuthorizedClient(OAuth2AuthorizedClient c, String tag) {
        if (c == null) {
            log.info("{} authorizedClient=null", tag);
            return;
        }
        if (c.getAccessToken() == null) {
            log.info("{} accessToken=null regId={} principal={}",
                    tag, c.getClientRegistration().getRegistrationId(), c.getPrincipalName());
            return;
        }

        String token = c.getAccessToken().getTokenValue();
        Instant exp = c.getAccessToken().getExpiresAt();

        //  토큰 전체 로그 금지: fingerprint로만 식별
        String fp = Integer.toHexString(token.hashCode());

        log.info("{} token.fp={} len={} exp={} principal={}",
                tag, fp, token.length(), exp, c.getPrincipalName());

        //  네 문제(typ/cnf) 핵심 지표
        safePeekHeader(token, tag);
        safePeekClaims(token, tag);
    }

    private void logAuthorizeDecision(OAuth2AuthorizedClient existing,
            OAuth2AuthorizedClient result,
            String principalName) {
        if (result == null || result.getAccessToken() == null) {
            log.warn("❌ [BFF DECISION] authorize failed principal={}", principalName);
            return;
        }

        if (existing == null || existing.getAccessToken() == null) {
            log.info("🔑 [BFF DECISION] NEW (no existing client in DB) principal={}", principalName);
            return;
        }

        String beforeFp = Integer.toHexString(existing.getAccessToken().getTokenValue().hashCode());
        String afterFp = Integer.toHexString(result.getAccessToken().getTokenValue().hashCode());

        if (beforeFp.equals(afterFp)) {
            log.info("🔑 [BFF DECISION] REUSE (same token) fp={} principal={}", afterFp, principalName);
        } else {
            log.warn(
                    "🔑🔑🔑 [BFF DECISION] ROTATED (token changed: refresh or re-issue) beforeFp={} afterFp={} principal={}",
                    beforeFp, afterFp, principalName);
        }
    }

    /**  RS 호출(기존 로직을 함수로 분리) */
    private Mono<ResponseEntity<byte[]>> callResourceServer(
            HttpServletRequest request,
            OAuth2AuthorizedClient client,
            String targetUri,
            HttpMethod method,
            byte[] bodyBytes,
            long start) {
        String token = client.getAccessToken().getTokenValue();
        WebClient.RequestBodySpec spec = webClient.method(method).uri(targetUri);

        // 헤더 구성
        spec.headers(headers -> {
            String contentType = request.getContentType();
            if (contentType != null)
                headers.set(HttpHeaders.CONTENT_TYPE, contentType);

            headers.set(HttpHeaders.ACCEPT, MediaType.APPLICATION_JSON_VALUE);
            headers.set("X-Caller", "bff-oauth2-client");

            boolean dpopEnabled = dpopEnableProperties.isEnabled();

            if (dpopEnabled) {
                //  RS 요청용 DPoP proof
                String dpopProof = dpopProofService.createProof(dpopEcJwk, targetUri, method.name());
                headers.set(HttpHeaders.AUTHORIZATION, "DPoP " + token);
                headers.set("DPoP", dpopProof);
            } else {
                headers.set(HttpHeaders.AUTHORIZATION, "Bearer " + token);
            }

            copyHeaderIfPresent(request, headers, "X-Request-Id");
            copyHeaderIfPresent(request, headers, "X-Correlation-Id");
        });

        WebClient.RequestHeadersSpec<?> headersSpec = (bodyBytes.length > 0)
                ? spec.bodyValue(bodyBytes)
                : spec;

        return headersSpec.exchangeToMono(resp -> {
            long elapsed = System.currentTimeMillis() - start;
            // log.info("---------------📌 [RS RESPONSE] status={} ({} ms)", resp.statusCode(), elapsed);

            return resp.bodyToMono(byte[].class)
                    .defaultIfEmpty(new byte[0])
                    .map(respBody -> {

                        HttpHeaders outHeaders = new HttpHeaders();
                        resp.headers().asHttpHeaders().forEach((k, v) -> {
                            if (isSafeResponseHeader(k))
                                outHeaders.put(k, v);
                        });

                        return new ResponseEntity<>(respBody, outHeaders, resp.statusCode());
                    });
        });
    }

    //  access token의 헤더(alg/kid/typ) 안전 peek
    private void safePeekHeader(String accessToken, String tag) {
        try {
            if (accessToken == null || accessToken.isBlank()) {
                log.info("{} peek header: -(token blank)", tag);
                return;
            }
            SignedJWT sjwt = SignedJWT.parse(accessToken);
            JWSHeader h = sjwt.getHeader();
            log.info("{} peek header: tye={}, alg={}, kid={}",
                    tag,
                    h.getType(),
                    h.getAlgorithm(),
                    h.getKeyID()
);
        } catch (Exception e) {
            log.info("{} peek header: -(failed: {})", tag, e.toString());
        }
    }

    // cnf 유무만 확인 (토큰 원문 로그 금지)
    private boolean isCnfMissing(String tokenValue) {
        try {
            SignedJWT sjwt = SignedJWT.parse(tokenValue);
            Object cnf = sjwt.getJWTClaimsSet().getClaim("cnf");
            return (cnf == null);
        } catch (Exception e) {
            log.warn("⚠️ cnf check failed: {}", e.toString());
            return false; // 파싱 실패면 일단 강제 refresh 안 함(원하면 true로 바꿔도 됨)
        }
    }

    //  access token의 주요 클레임(iss/sub/aud/cnf) 안전 peek
    private void safePeekClaims(String accessToken, String tag) {
        try {
            if (accessToken == null || accessToken.isBlank()) {
                log.info("{} peek claims: -(token blank)", tag);
                return;
            }
            SignedJWT sjwt = SignedJWT.parse(accessToken);
            JWTClaimsSet c = sjwt.getJWTClaimsSet();

            Object iss = c.getIssuer();
            Object sub = c.getSubject();
            Object aud = c.getAudience(); // List<String>
            Object cnf = c.getClaim("cnf"); // Map일 수도, null일 수도

            log.info("{}, peek claims: cnf={}, iss={}, sub={}, aud={}",
                    tag, cnf, iss, sub, aud);
        } catch (Exception e) {
            log.info("{} peek claims: -(failed: {})", tag, e.toString());
        }
    }

    private static void copyHeaderIfPresent(HttpServletRequest request,
            HttpHeaders headers,
            String headerName) {
        String v = request.getHeader(headerName);
        if (v != null && !v.isBlank()) {
            headers.set(headerName, v);
        }
    }

    private static boolean isSafeResponseHeader(String headerName) {
        // 프록시에서 그대로 흘려도 괜찮은 헤더만 선별 (필요시 확장)
        String h = headerName.toLowerCase(Locale.ROOT);
        return h.equals("content-type")
                || h.equals("cache-control")
                || h.equals("pragma")
                || h.equals("expires")
                || h.equals("set-cookie"); // BFF가 쿠키 내려줄 일이 있으면
    }
}

