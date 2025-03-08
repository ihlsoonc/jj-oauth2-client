package com.jinjin.kpcspiserver.common.oauth2client.dto;

import java.util.Map;

public class JinjinResponse implements OAuth2Response{

    private final Map<String, Object> attribute;

    // public JinjinResponse(Map<String, Object> attribute) {
    //     this.attribute = (Map<String, Object>) attribute.get("response");
    // }

    public JinjinResponse(Map<String, Object> attribute) {
        this.attribute = attribute;  // ✅ 전체를 그대로 저장
    }

    @Override
    public String getProvider() {

        return "jinjin";
    }

    @Override
    public String getProviderId() {
        if (attribute == null) {
            return null;
        }
        Object sub = attribute.get("sub");
        return sub != null ? sub.toString() : null;  // 없으면 null 반환
    }
    
    @Override
    public String getEmail() {
        if (attribute == null) {
            return null;
        }
        Object email = attribute.get("email");
        return email != null ? email.toString() : null;  // 없으면 null 반환
    }
    
    @Override
    public String getName() {
        if (attribute == null) {
            return null;
        }
        Object name = attribute.get("name");
        return name != null ? name.toString() : null;  // 없으면 null 반환
    }
    
}