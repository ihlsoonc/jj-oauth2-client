package com.jinjin.kpcspiserver.common.jwt.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jinjin.kpcspiserver.common.jwt.service.DeleteJwtAccess;
import com.jinjin.kpcspiserver.common.jwt.service.GetJwtAccess;

import jakarta.servlet.http.HttpServletRequest;

import lombok.AllArgsConstructor;

@AllArgsConstructor
@RestController
@RequestMapping("/api/jwt")
public class JwtAccessController {

    private final DeleteJwtAccess deleteJwtAccess;
    private final GetJwtAccess getJwtAccess;


    // 사용자 id로 토큰 조회
    @PostMapping("/get-access")
    public ResponseEntity<?> getAccessToken(
        @RequestBody Map<String, Object> requestBody, 
        HttpServletRequest request
    ) {
        // 서비스 계층에서 구성된 ResponseEntity를 그대로 반환
        return getJwtAccess.getJwtAccess(requestBody, request);
    }

    // 사용자 id로 토큰 삭제
    @PostMapping("/delete-access")
    public ResponseEntity<?> deleteTokens(
        @RequestBody Map<String, Object> requestBody, 
        HttpServletRequest request
    ) {
        // 서비스 계층에서 구성된 ResponseEntity를 그대로 반환
        return deleteJwtAccess.deleteJwtAccess(requestBody, request);
    }
}
