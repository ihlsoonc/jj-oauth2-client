package com.jinjin.kpcspiserver.common.oauth2client.dto;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.core.oidc.OidcIdToken;
import org.springframework.security.oauth2.core.oidc.OidcUserInfo;
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser;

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
        // 사용자 이름 반환
        return oAuth2Response.getName();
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
