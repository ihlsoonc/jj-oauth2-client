package com.jinjin.kpcserver.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

// @ConfigurationProperties를 통해 yml client.web-ports를 읽어오는 클래스
@Component
@ConfigurationProperties(prefix = "client") // client를 prefix로 사용
public class ClientProperties {

    private static final Logger logger = LoggerFactory.getLogger(ClientProperties.class); 

    private List<String> webPorts = new ArrayList<>(); // 기본값으로 빈 리스트 설정

    public List<String> getWebPorts() {
        return webPorts;
    }

    public void setWebPorts(List<String> webPorts) {
        this.webPorts = webPorts;
    }
}
