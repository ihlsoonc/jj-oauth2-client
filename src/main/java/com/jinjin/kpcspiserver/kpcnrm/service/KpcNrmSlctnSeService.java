package com.jinjin.kpcspiserver.kpcnrm.service;

import org.springframework.stereotype.Service;

import com.jinjin.kpcspiserver.common.error.service.ExceptionService.*;
import com.jinjin.kpcspiserver.kpcnrm.mapper.KpcNrmSlctnSeMapper;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@AllArgsConstructor
@Service
public class KpcNrmSlctnSeService {

    private final KpcNrmSlctnSeMapper kpcNrmSlctnSeMapper;

    /**
     * 체육인구분 전체 리스트 조회
     * @return 체육인구분 정보 리스트
     */
    public Map<String, Object> selectAllNrmAthlSe() {
        try {
            List<Map<String, Object>> results = kpcNrmSlctnSeMapper.selectAllNrmSlctnSe();
            if (results == null || results.isEmpty()) {
                throw new NoDataException("조회된 데이터가 없습니다.");
            }
            Map<String, Object> response = new HashMap<>();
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
}
