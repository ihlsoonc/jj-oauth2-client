package com.jinjin.kpcspiserver.common.oauth2client.controller;

import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.security.web.WebAttributes;
import org.springframework.stereotype.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


@Slf4j
@Controller
@AllArgsConstructor
public class LoginController {

    @GetMapping("/login")
    public String loginPage(@RequestParam(value = "error", required = false) String error,
                        HttpServletRequest request) throws Exception {

    if (error != null) {
        // Spring Security가 저장한 로그인 예외 객체 가져오기
        Exception exception = (Exception) request.getSession().getAttribute(WebAttributes.AUTHENTICATION_EXCEPTION);

        if (exception != null) {
            log.error("\n\n❌==================== 로그인 실패 ====================❌\n" +
                    "📝 메시지: {}\n" +
                    "⚠️ 예외 클래스: {}\n", 
                    exception.getMessage(), 
                    exception.getClass().getName(), 
                    exception);
            throw new Exception(exception);
        }
    }

    return "login";  // 로그인 화면으로 이동
    }
}
