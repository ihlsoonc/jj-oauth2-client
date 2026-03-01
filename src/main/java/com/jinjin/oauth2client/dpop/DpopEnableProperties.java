package com.jinjin.oauth2client.dpop;

import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * DPoP 설정 프로퍼티
 */
@ConfigurationProperties(prefix = "dpop")
public class DpopEnableProperties {

    /** yml의 dpop.enabled */
    private boolean enabled;

    public boolean isEnabled() { return enabled; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }
}
