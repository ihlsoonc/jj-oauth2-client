package com.jinjin.oauth2client.oauth2.service;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.oauth2.client.JdbcOAuth2AuthorizedClientService;
import org.springframework.security.oauth2.client.OAuth2AuthorizedClientService;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;

import lombok.AllArgsConstructor;

// 로그인 후 발급된 Provider Access Token / Refresh Token 저장
@Configuration
@AllArgsConstructor
public class CustomOAuth2AuthorizedClientService {
    private final ClientRegistrationRepository clientRegistrationRepository;
    private final JdbcTemplate jdbcTemplate;

    @Bean
    public OAuth2AuthorizedClientService oAuth2AuthorizedClientService() {
        return new JdbcOAuth2AuthorizedClientService(jdbcTemplate ,clientRegistrationRepository);
    }
}