package com.jinjin.kpcspiserver.common.alimtalk.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.jinjin.kpcspiserver.common.alimtalk.AlimtalkProperties;
import com.jinjin.kpcspiserver.common.error.service.ExceptionService.*;

import lombok.extern.slf4j.Slf4j;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

/* 주요 메서드 설명 */
/* 1. getAccessToken():
      - 알림톡 API에서 인증 토큰을 가져오는 메서드
      - 인증 토큰은 이후 메시지 전송에 필요 */

/* 2. sendAlimtalkByMatch(String matchNumber, String ACCESS_TOKEN):
      - 특정 경기와 관련된 여러명의 낙찰자들에게 알림톡 메시지를 전송*/

      
/* 3. sendOneAlimTalk(String alimMessage, String telno, String token):
      - 단일 사용자에게 알림톡 메시지를 전송
      - 메시지 내용과 사용자 전화번호, 인증 토큰을 사용 */

@Slf4j
@Service
public class AlimtalkService {

    @Autowired
    private AlimtalkProperties alimtalkProperties;

    private RestTemplate restTemplate = new RestTemplate();

    @SuppressWarnings("deprecation")
    public String getAccessToken() {
        log.info("getAccessToken 메서드 시작");

        String retToken = "";
        JSONObject jsonObject = new JSONObject();
        jsonObject.put("bsid", alimtalkProperties.getBsid());
        jsonObject.put("passwd", alimtalkProperties.getPasswd());

        try {
            RestTemplate restTemplate = new RestTemplate();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));

            HttpEntity<String> entity = new HttpEntity<>(jsonObject.toString(), headers);
            log.info("HttpEntity 생성 완료: {}", entity);

            ResponseEntity<String> response = restTemplate.exchange(alimtalkProperties.getTokenUrl(), HttpMethod.POST, entity, String.class);

            if (response.getStatusCode().value() != 200) {
                log.info("getToken 응답 오류: HTTP {}", response.getStatusCode());
                return "";
            } else {
                log.info("응답 상태 코드 확인 완료: 200 OK");
            }

            ObjectMapper objectMapper = new ObjectMapper();

            JsonNode responseJson = objectMapper.readTree(response.getBody());
            log.info("response 파싱된 JSON 객체: {}", responseJson);

            String responseCode = responseJson.get("responseCode").asText();
            log.info("응답 코드(responseCode): {}", responseCode);

            if ("1000".equals(responseCode)) {
                retToken = responseJson.get("token").asText();
                log.info("토큰 발급 성공: {}", retToken);
            } else {
                String errorMsg = responseJson.get("msg").asText();
                log.info("토큰 발급 실패: {} - {}", responseCode, errorMsg);
                return "";
            }
        } catch (Exception e) {
            throw new ServerException("시스템 오류 : 알림톡 전송 토큰 획득에 실패하였습니다.", e);
        }
        log.info("getAccessToken 메서드 종료, 반환할 토큰: {}", retToken);
        return retToken;
    }
    public Map<String, Object> sendAlimtalkByMatch(String matchNumber, String ACCESS_TOKEN) {

        // 상수 정의 (임의의 값으로 설정)
        String tel ="01052314223";
        String userName = "홍길동";
        String match_info = "2025년 3월 15일, FC서울 vs 인천유나이티드";
        String bidsArray = "A1     100,000원\nB3     80,000원\nC5     50,000원\n";
        int bidTotal = 230000; // 총 입찰 금액
        String pay_due = "2025년 3월 10일 오후 6시";
    
        // 알림톡 템플릿에 맞춘 메시지 문자열 생성
        String message = userName + "님의 낙찰 내용을 알려드립니다.\n" +
                        "경기 : " + match_info + "\n" +
                        "좌석   입찰금액\n" +
                        "--------------------------------\n" +
                        bidsArray +
                        "--------------------------------\n" +
                        "총 결제 금액은 " + bidTotal + "원입니다.\n" +
                        "결제시한 : " + pay_due;
    
        
        log.info("\n알림톡 전송 전화번호: {}\n\n{}\n", tel, message);
        // 전화번호별로 메시지 전송
        try {
            sendOneAlimTalk(message, tel, ACCESS_TOKEN);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "전송 처리가 성공적으로 수행되었습니다.");
            return response;
        } catch (Exception e) {
            throw new ServerException("전송에서 오류가 발생하였습니다.", e);
        }
    }
    
    public void sendOneAlimTalk(String alimMessage, String telno, String token) {
        log.info("sendOneAlimTalk 메서드 시작");

        Map<String, Object> requestBody = new HashMap<>();
        String msgIdx = String.valueOf(System.currentTimeMillis());
        log.info("\n메시지 인덱스(msgIdx) 생성: {}", msgIdx);

        requestBody.put("msgIdx", msgIdx);
        requestBody.put("countryCode",alimtalkProperties.getCountryCode());
        requestBody.put("recipient", telno);
        requestBody.put("senderKey", alimtalkProperties.getSenderKey());
        requestBody.put("message", alimMessage);
        requestBody.put("tmpltCode", alimtalkProperties.getTemplateCode());
        requestBody.put("resMethod", "PUSH");

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("bt-token", token);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

        log.info("\n알림톡 전송 요청 시작");
        try {
            ResponseEntity<String> response = restTemplate.exchange(alimtalkProperties.getSendUrl(), HttpMethod.POST, entity, String.class);
            log.info("알림톡 전송 결과: {}", response.getBody());
            if (response.getStatusCode() == HttpStatus.OK) {
                log.info("알림톡 전송 성공: {}", response.getBody());
            } else {
                log.info("알림톡 전송 오류: HTTP {}", response.getStatusCode());
            }
        } catch (Exception e) {
            throw new ServerException("시스템 오류 : 알림톡 전송 실패", e);
        }
    }
}

// // 3. 알림톡 결과 조회 메서드
    // public Map<String, Object> getAlimResult(String[] msgIdxArr, String token) throws IOException {
    //     HttpHeaders headers = new HttpHeaders();
    //     headers.setContentType(MediaType.APPLICATION_JSON);
    //     headers.set("bt-token", token);

    //     HttpEntity<String> entity = new HttpEntity<>(headers);
    //     ResponseEntity<String> response = restTemplate.exchange(RESULT_URL, HttpMethod.GET, entity, String.class);

    //     Map<String, Object> resultMap = new HashMap<>();
    //     int successCount = 0;
    //     int failCount = 0;
    //     List<Map<String, String>> failDetails = new ArrayList<>();

    //     if (response.getStatusCode() == HttpStatus.OK) {
    //         JsonNode jsonNode = objectMapper.readTree(response.getBody());
    //         if ("1000".equals(jsonNode.path("responseCode").asText())) {
    //             JsonNode responseArray = jsonNode.path("response");
    //             for (JsonNode item : responseArray) {
    //                 String msgIdx = item.path("msgIdx").asText();
    //                 String resultCode = item.path("resultCode").asText();

    //                 boolean isSuccess = Arrays.asList(msgIdxArr).contains(msgIdx) && "1000".equals(resultCode);
    //                 if (isSuccess) {
    //                     successCount++;
    //                 } else {
    //                     failCount++;
    //                     Map<String, String> failDetail = new HashMap<>();
    //                     failDetail.put("msgIdx", msgIdx);
    //                     failDetail.put("reason", item.path("reason").asText());
    //                     failDetails.add(failDetail);
    //                 }
    //             }
    //             resultMap.put("successCount", successCount);
    //             resultMap.put("failCount", failCount);
    //             resultMap.put("failDetails", failDetails);
    //         } else {
    //             throw new RuntimeException("결과 조회 실패: " + jsonNode.path("msg").asText());
    //         }
    //     }
    //     return resultMap;
    // }
// OAuth 2.0 인증 Response Syntax
// {
//     "code": "200",
//     "result": {
//       "detail_code": "NRM00000",
//       "detail_message": "성공"
//     },
//     "access_token": "example-token",
//     "token_type": "bearer",
//     "expires_in": 863999
//   }
  