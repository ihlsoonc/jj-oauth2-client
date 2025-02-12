package com.jinjin.kpcspiserver.kpcnrm.service;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

import com.jinjin.kpcspiserver.common.error.service.ExceptionService.*;
import com.jinjin.kpcspiserver.kpcnrm.mapper.KpcNrmSlctnPbancBscMapper;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
@Slf4j
@AllArgsConstructor
@Service
public class KpcNrmSlctnPbancBscService {

    private final KpcNrmSlctnPbancBscMapper pbancBscMapper;

    // 조건 기반으로 데이터 조회
    public Map<String, Object> queryNrmSlctnPbancBsc(Map<String, Object> params) {
        log.info("Received params: {}", params); // params를 JSON 형태로 출력
        try {
            Map<String, Object> response = new HashMap<>();
            List<Map<String, Object>> results = pbancBscMapper.queryNrmSlctnPbancBsc(params);
            if (results == null || results.isEmpty()) {
                response.put("success", true);
                response.put("message", "현재 조건에 검색 결과가 없습니다.");
                return response;
            }

            response.put("success", true);
            response.put("message", "성공적으로 조회되었습니다.");
            response.put("results", results);
            return response;

        } catch (Exception e) {
            throw new DataAccessException("데이터 조회 중 오류가 발생하였습니다.", e);
        }
    }

    // 키로 단건 조회
    public Map<String, Object> selectNrmSlctnPbancBsc(Map<String, Object> params) {

        try {
            Map<String, Object> result = pbancBscMapper.selectNrmSlctnPbancBsc(params);
            Map<String, Object> response = new HashMap<>();
            if (result == null || result.isEmpty()) {
                response.put("success", true);
                response.put("message", "해당 데이터를 찾을 수 없습니다.");
                return response;
            }

            response.put("success", true);
            response.put("message", "성공적으로 조회되었습니다.");
            response.put("results", result);
            return response;

        } catch (Exception e) {
            throw new DataAccessException("데이터 조회 중 오류가 발생하였습니다.", e);

        }
    }
    
    // 데이터 삽입
    public Map<String, Object> insertNrmSlctnPbancBsc(Map<String, Object> requstBody) {
        // 빈 문자열을 null로 변환
        requstBody.replaceAll((key, value) -> (value instanceof String && ((String) value).trim().isEmpty()) ? null : value);
    
        try {
            int affectedRows = pbancBscMapper.insertNrmSlctnPbancBsc(requstBody);
            if (affectedRows > 0) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "데이터가 성공적으로 등록되었습니다.");
                return response;
            } else {
                throw new ZeroAffectedRowException("등록된 데이터가 없습니다.");
            }
        } catch (ZeroAffectedRowException e) {
            throw e;
        } catch (DuplicateKeyException e) {
            throw new CustomDuplicateKeyException("중복된 데이터입니다. 입력 값을 확인하세요.");
        } catch (Exception e) {
            throw new DataAccessException("데이터 삽입 중 오류가 발생하였습니다.", e);
        }
    }
    

    // 데이터 수정
    public Map<String, Object> updateNrmSlctnPbancBsc(Map<String, Object> requstBody) {
        try {
            int affectedRows = pbancBscMapper.updateNrmSlctnPbancBsc(requstBody);
            if (affectedRows > 0) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "데이터가 성공적으로 수정되었습니다.");
                return response;
            } else {
                throw new NotFoundException("수정할 데이터를 찾을 수 없습니다.");
            }
        } catch (NotFoundException e) {
            throw e;
        } catch (Exception e) {
            throw new DataAccessException("데이터 수정 중 오류가 발생하였습니다.", e);
        }
    }

    // 데이터 삭제
    public Map<String, Object> deleteNrmSlctnPbancBsc(Map<String, Object> requstBody) {
        try {
            int affectedRows = pbancBscMapper.deleteNrmSlctnPbancBsc(requstBody);
            if (affectedRows > 0) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "데이터가 성공적으로 삭제되었습니다.");
                return response;
            } else {
                throw new NotFoundException("삭제할 데이터를 찾을 수 없습니다.");
            }
        } catch (NotFoundException e) {
            throw e;
        } catch (Exception e) {
            throw new DataAccessException("데이터 삭제 중 오류가 발생하였습니다.", e);
        }
    }
}
