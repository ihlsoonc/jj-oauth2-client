package com.jinjin.oauth2client.dpop;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * @ConfigurationProperties 클래스를 스프링 빈으로 등록하는 설정 클래스
 */
@Slf4j
@Configuration
@EnableConfigurationProperties({DpopEnableProperties.class, DpopKeyStoreProperties.class})
@RequiredArgsConstructor
public class DPoPConfigLog {

    private final DpopEnableProperties dpopEnableProperties;
    private final DpopKeyStoreProperties dpopKeyStoreProperties;

    /**
     * (선택) 앱 구동 시 설정값 로딩 여부 확인 로그
     */
    @PostConstruct
    public void logDpopConfig() {
        log.info("\n\n==================== DPoP 설정 로딩 확인 ====================");
        log.info("✅ dpop.enabled = {}", dpopEnableProperties.isEnabled());

        // enabled=false면 키스토어 설정은 굳이 안 봐도 되지만, 디버깅용으로 출력
        log.info("✅ dpop.keystore.location = {}", dpopKeyStoreProperties.getLocation());
        log.info("✅ dpop.keystore.alias    = {}", dpopKeyStoreProperties.getAlias());

    }
}
