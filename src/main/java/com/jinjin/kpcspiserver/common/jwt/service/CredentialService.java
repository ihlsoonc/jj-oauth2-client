package com.jinjin.kpcspiserver.common.jwt.service;

import com.jinjin.kpcspiserver.common.error.service.ExceptionService.ServerException;
import com.jinjin.kpcspiserver.common.jwt.JwtProperties;
import com.jinjin.kpcspiserver.common.jwt.mapper.AccessMapper;
import com.jinjin.kpcspiserver.common.jwt.repository.RefreshRepository;
import com.jinjin.kpcspiserver.common.error.service.ExceptionService.JwtAccessException;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;

import jakarta.servlet.http.HttpServletRequest;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@AllArgsConstructor
@Service
public class CredentialService {

    private final JWTUtil jwtUtil;
    private final AccessMapper accessMapper;
    private final RefreshRepository refreshRepository;
    private final JwtProperties jwtProperties;
    
    public Map<String, Object> getTokens(Map<String, Object> requestBody) {
        try{
            String authorization_code = (String) requestBody.get("authorization_code");
            Map<String, Object> params = new HashMap<>();
            params.put("user_uuid", authorization_code);
            Map<String, Object>  tokenInfo  = accessMapper.getAccessByUserUUID(params);
            int affectedRows = accessMapper.deleteAccessByUserUUID(params);        //조회 후 삭제

            Map<String, Object> response = new HashMap<>();
            if (tokenInfo != null) {
                String authToken = (String) tokenInfo.get("access");
                String roleFromToken =jwtUtil.getRole(authToken);
                response.put("success",true);
                response.put("access_token", tokenInfo.get("access"));
                response.put("refresh_token", tokenInfo.get("refresh"));
                response.put("username", tokenInfo.get("username"));
                response.put("userid", tokenInfo.get("userid"));
                response.put("role", roleFromToken);
                return response;
            } else {
                throw new JwtAccessException("access token정보를 찾을수 없습니다.");
            }
        } catch (JwtAccessException e) {
            throw e;

        } catch (Exception e) {
            throw new ServerException("getJwtAccess 처리 중 오류가 발생하였습니다.", e);
        }
    }


    public Map <String, Object> reissueAccessToken(Map<String, Object> requestBody, HttpServletRequest request) {
        Map<String, Object> results = new HashMap<>();
        log.info("\n\n reissue : {}", requestBody);
        // 쿠키에서 refresh 가져오기
        String refreshToken = (String) requestBody.get("refresh_token");

        // Refresh 토큰 검증
        Map<String, Object> validationResult = jwtUtil.validateRefresh(refreshToken);
        if (Boolean.FALSE.equals(validationResult.get("valid"))) {
            results.put("success", "false");
            results.put("message", (String) validationResult.get("message")+validationResult.get("errorCode"));
            return results;
        }

        // 새로운 JWT 발급
        String username = jwtUtil.getUsername(refreshToken);
        String role = jwtUtil.getRole(refreshToken);
        String newAccess = jwtUtil.createJwt("Authorization", username, role,jwtProperties.getAccessTokenExpiration());
        
        results.put("message", "Access Token이 재발급되었습니다.");
        results.put("success", "true");
        results.put("access_token", newAccess);
        results.put("refresh_token", refreshToken);

        //access token을 새로 발급할 때마다 refresh token을 재발급 한다면
        if (jwtProperties.getReissusRefreshWithAccessIssue().toLowerCase() == "yes") {
            String newRefresh = jwtUtil.createJwt("Refresh", username, role, jwtProperties.getRefreshTokenExpiration());  
            refreshRepository.deleteByRefresh(refreshToken);
            jwtUtil.addRefreshEntity(username, newRefresh, jwtProperties.getRefreshTokenExpiration());
            results.put("refresh_token", newRefresh);
            results.put("message", "Access Token과 refres token이 재발급되었습니다.");
        }

        return results;
    }
}

