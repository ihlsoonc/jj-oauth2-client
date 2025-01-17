package com.jinjin.kpcserver.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    // 정적 리소스 핸들러 설정
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // "/kpchome/**" 경로로 접근하는 정적 리소스 설정
        registry.addResourceHandler("/kpchome/**")
                .addResourceLocations("classpath:/static/kpchome/assets/")
                .setCachePeriod(3600) // 캐시 기간 설정 (3600초)
                .resourceChain(true);

        // "/kpcplayer/**" 경로로 접근하는 정적 리소스 설정
        registry.addResourceHandler("/kpcplayer/**")
                .addResourceLocations("classpath:/static/kpcplayer/assets/")
                .setCachePeriod(3600) // 캐시 기간 설정 (3600초)
                .resourceChain(true);

        // "/kpctraining/**" 경로로 접근하는 정적 리소스 설정
        registry.addResourceHandler("/kpctraining/**")
                .addResourceLocations("classpath:/static/kpctraining/assets/")
                .setCachePeriod(3600) // 캐시 기간 설정 (3600초)
                .resourceChain(true);

        // "/kpcopration/**" 경로로 접근하는 정적 리소스 설정
        registry.addResourceHandler("/kpcopration/**")
                .addResourceLocations("classpath:/static/kpcopration/assets/")
                .setCachePeriod(3600) // 캐시 기간 설정 (3600초)
                .resourceChain(true);
    }

    // // URL 리다이렉션 설정
    // @Override
    // public void addViewControllers(ViewControllerRegistry registry) {
    //     registry.addRedirectViewController("/assets/{filename}", "/kpchome/{filename}");
    // }
}
