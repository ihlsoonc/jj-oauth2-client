package com.jinjin.oauth2client.auth.model;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.core.oidc.OidcIdToken;
import org.springframework.security.oauth2.core.oidc.OidcUserInfo;
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser;

import com.jinjin.oauth2client.oauth2.response.OAuth2Response;

import java.util.Collection;
import java.util.Map;

/**
 * Custom OIDC 사용자 클래스
 */
public class CustomOidcUser extends DefaultOidcUser {

    private final OAuth2Response oAuth2Response;
    private final Collection<GrantedAuthority> roles; // 여러 권한을 가질 수 있도록 Collection 형태로 유지

    /**
     * 생성자
     *
     * @param oAuth2Response OAuth2 응답 정보
     * @param roles          사용자 역할 목록
     * @param idToken        ID 토큰
     * @param userInfo       사용자 정보
     */
    public CustomOidcUser(OAuth2Response oAuth2Response,
            Collection<GrantedAuthority> roles,
            OidcIdToken idToken,
            OidcUserInfo userInfo) {
        super(roles, idToken, userInfo); // 부모에도 roles 전달
        this.oAuth2Response = oAuth2Response;
        this.roles = roles;
    }

    @Override
    public Map<String, Object> getAttributes() {
        // 부모의 attributes 사용 (UserInfo + IdToken Claims 포함)
        return super.getAttributes();
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // 여러 역할 반환
        return roles;
    }

    @Override
    public String getName() {
        // ✅ 1순위: OAuth2Response의 name
        String name = oAuth2Response.getName();
        if (name != null && !name.isBlank()) {
            return name;
        }

        // ✅ 2순위: 너가 이미 만드는 username (provider-providerId)
        String username = getUsername();
        if (username != null && !username.isBlank()) {
            return username;
        }

        // ✅ 3순위: sub (OIDC에서 보통 항상 존재)
        Object sub = getAttributes().get("sub");
        if (sub != null && !sub.toString().isBlank()) {
            return sub.toString();
        }

        // ✅ 최후의 보루 (여기까지 오면 거의 설정/토큰이 잘못된 상태)
        return "unknown-user";
    }

    /**
     * provider-providerId 형태의 사용자 고유 ID 반환
     */
    public String getUsername() {
        return oAuth2Response.getProvider() + "-" + oAuth2Response.getProviderId();
    }

    /**
     * OAuth2 응답 객체 반환
     */
    public OAuth2Response getOAuth2Response() {
        return oAuth2Response;
    }

    /**
     * 역할 목록 반환
     */
    public Collection<GrantedAuthority> getRoles() {
        return roles;
    }
}
