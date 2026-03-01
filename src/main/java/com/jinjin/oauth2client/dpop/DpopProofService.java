package com.jinjin.oauth2client.dpop;

import com.nimbusds.jose.*;
import com.nimbusds.jose.crypto.ECDSASigner;
import com.nimbusds.jose.jwk.ECKey;
import com.nimbusds.jose.util.Base64URL;
import com.nimbusds.jwt.JWTClaimsSet;
import com.nimbusds.jwt.SignedJWT;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.util.Date;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class DpopProofService {

    // ✅ 토큰 발급(/oauth2/token) 때도 사용한 "동일한" 고정키 Bean을 주입받아야 함
    // private final ECKey dpopEcJwk;

    /**
     * DPoP Proof 생성
     * - htu: 요청 URI (구현에 따라 query 제외가 안전한 경우가 많음)
     * - htm: HTTP Method (GET/POST/PUT...)
     */

    public String createProof(ECKey dpopEcJwk, String htu, String htm) {
        try {
            if (dpopEcJwk == null) {
                throw new IllegalStateException("DPoP ECKey(dpopEcJwk)가 null 입니다. 키 생성/주입/세션로드를 확인하세요.");
            }

            // ✅ (권장) htu는 query 제거한 형태로 맞추는 편이 안전함
            String normalizedHtu = stripQuery(htu);
            // DPoPProof 용 JWT Claims 구성
            JWTClaimsSet claimsSet = new JWTClaimsSet.Builder()
                    .jwtID(UUID.randomUUID().toString()) // jti: 필수
                    .claim("htm", htm) // htm: 필수 (GET/POST 등)
                    .claim("htu", normalizedHtu) // htu: 필수 ( HTTP target URI)
                    .issueTime(new Date()) // iat: 권장
                    .build();

            // Header에 DPoP용 키(Public Key) 포함
            JWSHeader header = new JWSHeader.Builder(JWSAlgorithm.ES256)
                    .type(new com.nimbusds.jose.JOSEObjectType("dpop+jwt"))
                    .jwk(dpopEcJwk.toPublicJWK()) // ✅ 공개키 포함(토큰 바인딩의 기준)
                    .build();

            SignedJWT signedJWT = new SignedJWT(header, claimsSet);
            signedJWT.sign(new ECDSASigner(dpopEcJwk)); // ✅ 동일 개인키로 서명

            // ✅ 디버깅: 현재 proof에 들어가는 키의 thumbprint(jkt) 확인
            Base64URL jkt = dpopEcJwk.toPublicJWK().computeThumbprint();
            log.info("🟦 DPoP proof 생성: htm={}, htu={}, jkt={}", htm, normalizedHtu, jkt.toString());

            return signedJWT.serialize();
        } catch (JOSEException e) {
            throw new RuntimeException("❌ DPoP Proof 생성 실패", e);
        }

    }

    private static String stripQuery(String htu) {
        try {
            URI u = URI.create(htu);
            // scheme://host:port/path 만 남기고 query/fragment 제거
            URI normalized = new URI(
                    u.getScheme(),
                    u.getAuthority(),
                    u.getPath(),
                    null,
                    null);
            return normalized.toString();
        } catch (Exception e) {
            // URI 파싱 실패 시 원문 사용(최후의 수단)
            return htu;
        }
    }
}
