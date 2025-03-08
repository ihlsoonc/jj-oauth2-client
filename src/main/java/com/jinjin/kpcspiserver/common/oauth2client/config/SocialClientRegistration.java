package com.jinjin.kpcspiserver.common.oauth2client.config;

import org.springframework.security.oauth2.client.registration.ClientRegistration;
import org.springframework.security.oauth2.core.AuthorizationGrantType;
import org.springframework.security.oauth2.core.oidc.IdTokenClaimNames;
import org.springframework.stereotype.Component;

@Component
public class SocialClientRegistration {

    public ClientRegistration jinjinClientRegistration() {

        return ClientRegistration.withRegistrationId("jinjin")
                .clientId("59ed8dae-7070-460f-abe0-50e04e2a4cf9")       // clientname :jj-oauth-client
                .clientSecret("jj-oauth-client-secret")
                .redirectUri("http://localhost:9002/login/oauth2/code/jinjin")
                .authorizationGrantType(AuthorizationGrantType.AUTHORIZATION_CODE)
                .scope("openid","profile","name", "email","read")       //userinfo는 openid scope필요
                .authorizationUri("http://localhost:9003/oauth2/authorize")
                .tokenUri("http://localhost:9003/oauth2/token")
                // .userInfoUri("http://localhost:9003/connect/userinfo")
                .userInfoUri("http://localhost:9001/me")
                .userNameAttributeName("username")
                .jwkSetUri("http://localhost:9003/oauth2/jwks")  // 필요,OidcIdTokenDecoderFactory.buildDecoder <=authenticate
                .build();
    }


    public ClientRegistration naverClientRegistration() {

        return ClientRegistration.withRegistrationId("naver")
                .clientId("2NXDSEmCUHTrm_YGv3ap")
                .clientSecret("aJy0uGGIgm")
                .redirectUri("http://localhost:9002/login/oauth2/code/naver")
                .authorizationGrantType(AuthorizationGrantType.AUTHORIZATION_CODE)
                .scope("name", "email")
                .authorizationUri("https://nid.naver.com/oauth2.0/authorize")
                .tokenUri("https://nid.naver.com/oauth2.0/token")
                .userInfoUri("https://openapi.naver.com/v1/nid/me")
                .userNameAttributeName("response")
                .build();
    }

    public ClientRegistration googleClientRegistration() {

        return ClientRegistration.withRegistrationId("google")
                .clientId("f4970eb1-2ac0-4da0-8b6a-b3a6cf752de8")
                .clientSecret("jj-oauth-client-secret")
                .redirectUri("http://localhost:9002/login/oauth2/code/google")
                .authorizationGrantType(AuthorizationGrantType.AUTHORIZATION_CODE)
                .scope("profile", "email")
                .authorizationUri("https://accounts.google.com/o/oauth2/v2/auth")
                .tokenUri("https://www.googleapis.com/oauth2/v4/token")
                .jwkSetUri("https://www.googleapis.com/oauth2/v3/certs")
                .issuerUri("https://accounts.google.com")
                .userInfoUri("https://www.googleapis.com/oauth2/v3/userinfo")
                .userNameAttributeName(IdTokenClaimNames.SUB)
                .build();
    }


}