package com.jinjin.oauth2client.oauth2.config;

import java.util.List;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import lombok.Getter;
import lombok.Setter;

@Component
@ConfigurationProperties(prefix = "app.oauth2.redirect")
@Getter
@Setter
public class OAuth2RedirectProperties {

    private List<String> allowedOrigins;
}
