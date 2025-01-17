package com.jinjin.kpcserver.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import jakarta.servlet.http.HttpServletRequest;

/*
 * SPA(Single Page Application) 컨트롤러 클래스
 * Vue 클라이언트를 빌드한 후 모든 요청을 index.html로 포워딩하여 SPA가 동작하도록 설정
 */

@Controller
public class SpaController {



    /*
     * HomeController 클래스
     * 특정 경로를 처리하고 index.html로 모든 요청을 포워딩 : 경로에 .이 포함된 예 .css, .pgn .js등등
     * 경로에 '.'이 없는 모든 요청을 처리합니다.
     */

    @Controller
    public class HomeController {

        private static final Logger logger = LoggerFactory.getLogger(HomeController.class);

        /*
         * Get 요청을 처리하는 메서드
         * 경로에 '.'이 포함되지 않은 모든 요청을 index.html로 포워딩.
         * 이 설정은 SPA에서 클라이언트 라우팅을 지원하기 위해 필요.
         */
        
         @GetMapping(value = {
            "/kpchome/**", 
            "/kpchome", 
            "/kpcplayer/**", 
            "/kpcplayer",
            "/kpctraining/**",
            "/kpctraining",
            "/kpcoperation/**",
            "/kpcoperation"
        })
      public String getIndex(HttpServletRequest request) {
        String requestUri = request.getRequestURI();

        // 요청 경로가 "/kpcplayer" 또는 "/kpcplayer/**"인 경우
        if (requestUri.startsWith("/kpcplayer")) {
            logger.info("\n\n---------------------- Request forwarded to index2.html\n");
            return "forward:/index2.html"; // index2.html로 리다이렉트
        }

        // 그 외의 경로는 index.html로 처리
        logger.info("\n\n---------------------- Request forwarded to index.html\n");
        return "forward:/index.html"; // index.html로 리다이렉트
    }
    }
}
