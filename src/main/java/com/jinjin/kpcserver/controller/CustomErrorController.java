package com.jinjin.kpcserver.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.web.error.ErrorAttributeOptions;
import org.springframework.boot.web.servlet.error.ErrorAttributes;
import org.springframework.boot.web.servlet.error.ErrorController;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.ModelAndView;

import com.jinjin.kpcserver.KpcserverApplication;

import org.springframework.web.context.request.WebRequest;

@Controller
public class CustomErrorController implements ErrorController {
    Logger logger = LoggerFactory.getLogger(KpcserverApplication.class);
    private final ErrorAttributes errorAttributes;

    public CustomErrorController(ErrorAttributes errorAttributes) {
        this.errorAttributes = errorAttributes;
    }

    @RequestMapping("/error")

        public String handleError(WebRequest webRequest) {
    // public ModelAndView handleError(WebRequest webRequest) {
        // 에러 정보를 가져오기
        var errorDetails = errorAttributes.getErrorAttributes(webRequest, ErrorAttributeOptions.defaults());
    
        // ModelAndView 객체 생성
        // ModelAndView modelAndView = new ModelAndView();
    
        // 에러 정보를 모델에 추가
        String message = String.format(
            "\n\n------  Timestamp: %s%nStatus: %s%nError: %s%nMessage: %s%nPath: %s -----\n",
            errorDetails.get("timestamp"),
            errorDetails.get("status"),
            errorDetails.get("error"),
            errorDetails.get("message"),
            errorDetails.get("path")
        );
        // );
        // modelAndView.addObject("timestamp", errorDetails.get("timestamp"));
        // modelAndView.addObject("status", errorDetails.get("status"));
        // modelAndView.addObject("error", errorDetails.get("error"));
        // modelAndView.addObject("message", errorDetails.get("message"));
        // modelAndView.addObject("path", errorDetails.get("path"));
    
        // 상태 코드 확인 후 뷰 네임 설정
        int status = (int) errorDetails.get("status");
        if (status == 404) {
            // 404 상태 코드 로그 기록
            logger.error("\n\n404 Not Found: {}", message);
            // modelAndView.setViewName("404Error"); // 404 에러 전용 뷰
            return message;
        } else {
            // 기타 에러 상태 코드 로그 기록
            logger.error("\n\nError occurred with status: {}, message: {}", status, message);
            // modelAndView.setViewName("generalError"); // 기타 에러 전용 뷰
            return message;
        }
        // return modelAndView;
    }
    
    }
    