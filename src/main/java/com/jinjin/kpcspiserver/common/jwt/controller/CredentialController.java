package com.jinjin.kpcspiserver.common.jwt.controller;

import com.jinjin.kpcspiserver.common.jwt.service.CredentialService;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;

@AllArgsConstructor
@RestController
@RequestMapping("/credential")
public class CredentialController {

    private final CredentialService credentialService;

    // 사용자 id로 토큰 조회
    @PostMapping("/token")
    public ResponseEntity<?> getTokens(@RequestBody Map<String, Object> requestBody)
    {
        // 서비스 계층에서 구성된 ResponseEntity를 그대로 반환
        Map<String, Object> result = credentialService.getTokens(requestBody);
        return ResponseEntity.ok(result); 
    }
    @PostMapping("/token-refresh")
    public ResponseEntity<?> refreshAccess(@RequestBody Map<String, Object> requestBody, HttpServletRequest request, HttpServletResponse response)
    {
        // 서비스 계층에서 구성된 ResponseEntity를 그대로 반환
        Map<String, Object > result = credentialService.reissueAccessToken(requestBody,  request);
        return ResponseEntity.ok(result); 
    }

}
