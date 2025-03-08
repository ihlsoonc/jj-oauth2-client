package com.jinjin.kpcspiserver.common.jwt.service;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.jinjin.kpcspiserver.common.error.dto.ErrorResponse;
import com.jinjin.kpcspiserver.common.jwt.JwtProperties;
import com.jinjin.kpcspiserver.common.jwt.repository.RefreshRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/* cookie의 refresh로 access token재발급 */
/* yml의 putTokenInBody와 reissueRefreshWithAccessRefresh flag 참조함 */

@Slf4j
@AllArgsConstructor
@Service
public class ReissueService {

    private final JWTUtil jwtUtil;
    private final RefreshRepository refreshRepository;  //refresh token 재발급 용
    private final JwtProperties jwtProperties;
    
    public ResponseEntity<?> reissueAccessToken(Map<String, Object> requestBody, HttpServletRequest request, HttpServletResponse response) {

        // 쿠키에서 refresh 가져오기
        String refreshToken = jwtUtil.getRefreshTokenFromCookies(request, "Refresh");

        // Refresh 토큰 검증
        Map<String, Object> validationResult = jwtUtil.validateRefresh(refreshToken);
        if (Boolean.FALSE.equals(validationResult.get("valid"))) {
            ErrorResponse errorResponse = new ErrorResponse(false,
                HttpStatus.UNAUTHORIZED.value(),
                (String) validationResult.get("errorCode"),
                (String) validationResult.get("message")
            );
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse.toMap());
        }

        // 새로운 JWT 발급
        String username = jwtUtil.getUsername(refreshToken);
        String role = jwtUtil.getRole(refreshToken);
        String newAccess = jwtUtil.createJwt("Authorization", username, role,jwtProperties.getAccessTokenExpiration());
        
        // 응답 설정
        response.addHeader("Authorization", "Bearer " + newAccess);
        response.addCookie(jwtUtil.createCookie("Refresh", refreshToken, jwtProperties.hashCode()));
        response.setContentType("application/json");
        
        Map<String, Object> reponseBody = new HashMap<>();
        reponseBody.put("success",true);
        reponseBody.put("message", "Access Token이 재발급되었습니다.");
        if ("yes".equalsIgnoreCase(jwtProperties.getPutTokenInBody())) {
            reponseBody.put("access_token", newAccess);  // 응답에 새로운 access 토큰 포함
        }
        
        //access token을 재발급할 때마다 refresh token을 재발급
        if ("yes".equalsIgnoreCase(jwtProperties.getReissusRefreshWithAccessIssue())) {
            String newRefresh = jwtUtil.createJwt("Refresh", username, role, jwtProperties.getRefreshTokenExpiration());  
            refreshRepository.deleteByRefresh(refreshToken);
            jwtUtil.addRefreshEntity(username, newRefresh, jwtProperties.getRefreshTokenExpiration());
            response.addCookie(jwtUtil.createCookie("Refresh", newRefresh, jwtProperties.getCookieMaxAge())); 
            reponseBody.put("message", "Access Token과 refres token이 재발급되었습니다.");
            if ("yes".equalsIgnoreCase(jwtProperties.getPutTokenInBody())) {
                reponseBody.put("refresh_token", newRefresh);  // 응답에 새로운 Refresh 토큰 포함
            }
        }
        return ResponseEntity.status(HttpStatus.OK).body(reponseBody);
    }
}

