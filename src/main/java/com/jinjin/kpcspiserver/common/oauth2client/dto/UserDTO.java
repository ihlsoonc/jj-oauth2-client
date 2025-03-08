package com.jinjin.kpcspiserver.common.oauth2client.dto;

import lombok.Getter;

import lombok.Setter;

@Getter
@Setter
public class UserDTO {

    private String role;
    private String name;
    private String username;

    @Override
    public String toString() {
        return "UserDTO{" +
                "role='" + role + '\'' +
                ", name='" + name + '\'' +
                ", username='" + username + '\'' +
                '}';
    }
}