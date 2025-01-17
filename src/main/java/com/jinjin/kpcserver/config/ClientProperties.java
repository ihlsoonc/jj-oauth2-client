package com.jinjin.kpcserver.config;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Component;

// @ConfigurationProperties를 통해 YAML의 client.web-ports를 읽어오는 클래스
@Component
public class ClientProperties {
    private List<String> webPorts = new ArrayList<>(); // 기본값으로 빈 리스트 설정

    public List<String> getWebPorts() {
        return webPorts;
    }

    public void setWebPorts(List<String> webPorts) {
        this.webPorts = webPorts;
    }
}