package com.jinjin.kpcspiserver.kpcnrm.service;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;

import com.jinjin.kpcspiserver.common.error.service.ExceptionService.*;
import com.jinjin.kpcspiserver.kpcnrm.mapper.KpcNrmSlctnPbancEvlIdctBscMapper;

import lombok.extern.slf4j.Slf4j;

import java.util.Map;
import java.util.HashMap;
import java.util.List;

@Slf4j
@Service
public class KpcNrmSlctnPbancEvlIdctBscService {

    private final KpcNrmSlctnPbancEvlIdctBscMapper evlIdctMapper;

    // 생성자 주입
    public KpcNrmSlctnPbancEvlIdctBscService(KpcNrmSlctnPbancEvlIdctBscMapper evlIdctMapper) {
        this.evlIdctMapper = evlIdctMapper;
    }

    // 조건 기반으로 데이터 조회
    public Map<String, Object> selectAllNrmSlctnPbancEvlIdctBsc(Map<String, Object> params) {
        try {
            Map<String, Object> response = new HashMap<>();

            List<Map<String, Object>> results = evlIdctMapper.selectAllNrmSlctnPbancEvlIdctBsc(params);
            if (results == null || results.isEmpty()) {
                response.put("success", true);
                response.put("message", "현재 평가지표 데이터가 업습니다.");
                response.put("results", results);
            }
            response.put("success", true);
            response.put("message", "성공적으로 조회되었습니다.");
            response.put("results", results);
            return response;
        } catch (NoDataException e) {
            throw e;
        } catch (Exception e) {
            throw new DataAccessException("데이터 조회 중 오류가 발생하였습니다.", e);
        }
    }

    // 단일 데이터 조회
    public Map<String, Object> selectNrmSlctnPbancEvlIdctBsc(Map<String, Object> params) {
        try {
            List<Map<String, Object>> results = evlIdctMapper.selectNrmSlctnPbancEvlIdctBsc(params);
            if (results == null || results.isEmpty()) {
                throw new NotFoundException("해당 데이터를 찾을 수 없습니다.");
            }
            return results.get(0); // 단일 데이터 반환
        } catch (NotFoundException e) {
            throw e;
        } catch (Exception e) {
            throw new DataAccessException("데이터 조회 중 오류가 발생하였습니다.", e);
        }
    }

    // 데이터 삽입
    public Map<String, Object> insertNrmSlctnPbancEvlIdctBsc(Map<String, Object> requestBody) {
        try {
            int affectedRows = evlIdctMapper.insertNrmSlctnPbancEvlIdctBsc(requestBody);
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

    // 일괄 삭제
    public Map<String, Object> batchDeleteNrmSlctnPbancEvlIdctBsc(Map<String, Object> params) {
    
        try {

            // 공통 키 추출
            Map<String, Object> keyParams = new HashMap<>();
            keyParams.put("CLS_CD", params.get("CLS_CD"));
            keyParams.put("SLCTN_YR", params.get("SLCTN_YR"));
            keyParams.put("SLCTN_PBANC_SN", params.get("SLCTN_PBANC_SN"));
    
            // 기존 데이터 삭제
            evlIdctMapper.deleteNrmSlctnPbancEvlIdctBsc(keyParams);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "데이터가 성공적으로 삭제되었습니다.");
            return response;

        } catch (ZeroAffectedRowException e) {
            throw e;
        } catch (DuplicateKeyException e) {
            throw new CustomDuplicateKeyException("중복된 데이터가 있습니다. 입력 값을 확인하세요.");
        } catch (Exception e) {
            throw new DataAccessException("데이터 삽입 중 오류가 발생하였습니다.", e);
        }
    }

    public Map<String, Object> batchInsertNrmSlctnPbancEvlIdctBsc(List<Map<String, Object>> paramsList) {
    
        try {
            // 입력된 데이터가 없는 경우 처리
            if (paramsList == null || paramsList.isEmpty()) {
                throw new BadRequestException("입력된 데이터가 비어있습니다.");
            }
    
            // 공통 키 추출
            Map<String, Object> keyParams = new HashMap<>();
            keyParams.put("CLS_CD", paramsList.get(0).get("CLS_CD"));
            keyParams.put("SLCTN_YR", paramsList.get(0).get("SLCTN_YR"));
            keyParams.put("SLCTN_PBANC_SN", paramsList.get(0).get("SLCTN_PBANC_SN"));
    
            // 기존 데이터 삭제
            evlIdctMapper.deleteNrmSlctnPbancEvlIdctBsc(keyParams);
    
            // 데이터 삽입
            int totalAffectedRows = 0;
            for (int i = 0; i < paramsList.size(); i++) {
                Map<String, Object> params = paramsList.get(i);
                int affectedRows = evlIdctMapper.insertNrmSlctnPbancEvlIdctBsc(params);
                totalAffectedRows += affectedRows;
            }
    
            if (totalAffectedRows > 0) {
                Map<String, Object> response = new HashMap<>();
                response.put("success", true);
                response.put("message", "총 " + totalAffectedRows + "개의 데이터가 성공적으로 등록되었습니다.");
                return response;
            } else {
                throw new ZeroAffectedRowException("등록된 데이터가 없습니다.");
            }
        } catch (ZeroAffectedRowException e) {
            throw e;
        } catch (DuplicateKeyException e) {
            throw new CustomDuplicateKeyException("중복된 데이터가 있습니다. 입력 값을 확인하세요.");
        } catch (Exception e) {
            throw new DataAccessException("데이터 삽입 중 오류가 발생하였습니다.", e);
        }
    }
    
    // 데이터 수정
    public Map<String, Object> updateNrmSlctnPbancEvlIdctBsc(Map<String, Object> requestBody) {
        try {
            int affectedRows = evlIdctMapper.updateNrmSlctnPbancEvlIdctBsc(requestBody);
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
    public Map<String, Object> deleteNrmSlctnPbancEvlIdctBsc(Map<String, Object> requestBody) {
        try {
            int affectedRows = evlIdctMapper.deleteNrmSlctnPbancEvlIdctBsc(requestBody);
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
