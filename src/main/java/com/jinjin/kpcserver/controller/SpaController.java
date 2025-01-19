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
     * 특정 경로를 처리하고 index.html로 모든 요청을 포워딩
     * 경로에 '.'이 없는 모든 요청을 처리합니다.(경로에 .이 포함된 예 .css, .pgn .js등등)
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
            "/kpchome", 
            "/kpcplayer",
            "/kpctraining",
            "/kpcoperation"
        })
      public String getIndex(HttpServletRequest request) {
        String requestUri = request.getRequestURI();
        // 포워드된 요청인지 확인
        if (request.getAttribute("isForwarded") != null) {
            logger.warn("\n\n------------------ Already forwarded, skipping forwarded request: {}\n", requestUri);
            return null; // 더 이상 처리하지 않음
        }

        // 포워드 플래그 설정
        request.setAttribute("isForwarded", true);
        // 요청 경로별로 index page로 refirect 
        if (requestUri.startsWith("/kpchome")) {
            logger.info("\n\n------------------ /kpchome Request forwarded to /indexkpchome.html ---- url:{}\n",requestUri);
            return "forward:/indexkpchome.html"; // 리다이렉트
        }

        // 요청 경로가 "/kpcplayer/"이고, 이미 포워드된 요청이 아닌 경우에만 처리
        if (requestUri.startsWith("/kpcplayer"))  {
            logger.info("\n\n------------------ /kpcplayer Request forwarded to /indexkpcplayer.html ---- url:{}\n",requestUri);
            return "forward:/indexkpcplayer.html"; // 리다이렉트
        }


        if (requestUri.startsWith("/kpctraining")) {
            logger.info("\n\n------------------ /kpctraining Request forwarded to /indexkpctraining.html ---- url:{}\n",requestUri);
            return "forward:/indexkpctraining.html"; // 리다이렉트
        }


        if (requestUri.startsWith("/kpcoperation")) {
            logger.info("\n\n------------------ /kpcoperation Request forwarded to /indexkpcoperation.html ---- url:{}\n",requestUri);
            return "forward:/indexkpcoperation.html"; // 리다이렉트
        }

        // // 그 외의 경로는 index.html로 처리
        logger.warn("\n\n------------------others Request forwarded to index.html ---- url:{}\n",requestUri);
        return "forward:/index.html"; // index.html로 리다이렉트
    }
    }
}
