package com.jinjin.oauth2client.util;

import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Optional;

import org.springframework.util.SerializationUtils;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;

@Slf4j
public class CookieUtils {

    public static Optional<Cookie> getCookie(HttpServletRequest request, String name) {
        Cookie[] cookies = request.getCookies();
        if (cookies != null && cookies.length > 0) {
            for (Cookie cookie : cookies) {
                if (cookie.getName().equals(name)) {
                    return Optional.of(cookie);
                }
            }
        }
        log.info("[GET] 쿠키 없음 : {}", name);
        return Optional.empty();
    }

    /**
     * Set-Cookie 헤더로 쿠키 추가
     * - SameSite를 적용하기 위해 Cookie API 대신 헤더를 직접 구성
     * - oauth2_auth_request: urlEncode=false 권장 (이미 URL-safe Base64)
     * - redirect_uri: urlEncode=true 권장
     */
    public static void addCookie(HttpServletResponse response,
            String name,
            String value,
            int maxAge,
            String sameSite,
            boolean secure,
            boolean urlEncode) {

        String cookieValue = urlEncode
                ? URLEncoder.encode(value, StandardCharsets.UTF_8)
                : value;

        StringBuilder sb = new StringBuilder();
        sb.append(name).append("=").append(cookieValue)
                .append("; Path=/")
                .append("; Max-Age=").append(maxAge)
                .append("; HttpOnly")
                .append("; SameSite=").append(sameSite);

        if (secure) {
            sb.append("; Secure");
        }

        // ✅ 필요하면 도메인 지정(서브도메인 공유 등)도 여기서 처리
        // sb.append("; Domain=localhost");

        response.addHeader("Set-Cookie", sb.toString());
        // log.info("📂 [ADD] 쿠키 추가 : {} (Max-Age={}, SameSite={}, Secure={}, urlEncode={})",
        //         name, maxAge, sameSite, secure, urlEncode);
    }

    /**
     * Set-Cookie 헤더로 쿠키 삭제
     * - addCookie와 동일한 속성(SameSite/Secure/Path)을 맞춰야 삭제가 안정적으로 됨
     */
    public static void deleteCookie(HttpServletResponse response,
            String name,
            String sameSite,
            boolean secure) {

        StringBuilder sb = new StringBuilder();
        sb.append(name).append("=; Path=/; Max-Age=0; HttpOnly; SameSite=").append(sameSite);
        if (secure) {
            sb.append("; Secure");
        }
        response.addHeader("Set-Cookie", sb.toString());
        // log.info("📂 [DELETE] 쿠키 삭제 : {}", name);
    }

    public static String serialize(Object object) {
        return Base64.getUrlEncoder().encodeToString(SerializationUtils.serialize(object));
    }

    public static String urlDecode(String v) {
        return URLDecoder.decode(v, StandardCharsets.UTF_8);
    }

    public static <T> T deserialize(Cookie cookie, Class<T> cls) {
        String v = cookie.getValue();

        // ✅ 과거 urlEncode=true로 저장된 쿠키가 남아있을 수 있음
        if (v.contains("%")) {
            v = URLDecoder.decode(v, StandardCharsets.UTF_8);
        }

        return cls.cast(SerializationUtils.deserialize(Base64.getUrlDecoder().decode(v)));
    }
}
