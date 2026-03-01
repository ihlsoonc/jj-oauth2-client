package com.jinjin.oauth2client.auth.handler;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.web.authentication.logout.LogoutSuccessHandler;
import jakarta.servlet.http.HttpServletResponse; // ✅
@Configuration
public class LogoutHandlerConfig {

    @Bean
    public LogoutSuccessHandler  customOidcLogoutSuccessHandler() {
        return (request, response, authentication) -> {

            response.setStatus(HttpServletResponse.SC_OK);

            // (선택) JSON 응답 주고 싶으면
            response.setContentType("application/json;charset=UTF-8");
            response.getWriter().write("{\"message\":\"logout success\"}");
        };
    }
}