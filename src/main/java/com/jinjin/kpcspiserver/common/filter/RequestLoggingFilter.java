
package com.jinjin.kpcspiserver.common.filter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.util.ContentCachingRequestWrapper;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Slf4j
@Component
public class RequestLoggingFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        ContentCachingRequestWrapper wrappedRequest = new ContentCachingRequestWrapper(request);

        log.info("\n\n--------------------- Incoming request: "
                + request.getMethod()
                + " "
                + request.getRequestURI()
                + " Params: "
                + request + "\n");

        filterChain.doFilter(wrappedRequest, response);

        byte[] content = wrappedRequest.getContentAsByteArray();
        
        if (content.length > 0) {
            String requestBody = new String(content, StandardCharsets.UTF_8);
            log.info("\n\n--------------------- Request Body:" + " "
                    + requestBody);
        }

        log.info("\n\n================ Request ended:" + " "
                + response.getStatus() + " "
                + request.getRequestURI());
    }
}

