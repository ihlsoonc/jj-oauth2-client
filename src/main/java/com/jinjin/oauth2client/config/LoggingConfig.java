package com.jinjin.oauth2client.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.jinjin.oauth2client.loggingFilter.CorsLoggingFilter;
import com.jinjin.oauth2client.loggingFilter.RequestLoggingFilter;
import com.jinjin.oauth2client.loggingFilter.SecurityContextLoggingFilter;

@Configuration
public class LoggingConfig {
    // ✅ 로깅 필터 Bean들
    @Bean
    public SecurityContextLoggingFilter securityContextLoggingFilter() {
        return new SecurityContextLoggingFilter();
    }

    @Bean
    public RequestLoggingFilter requestLoggingFilter() {
        return new RequestLoggingFilter();
    }

    @Bean
    public CorsLoggingFilter corsLoggingFilter() {
        return new CorsLoggingFilter();
    }

}
