package com.jinjin.kpcspiserver.kpcnrm.mapper;

import org.apache.ibatis.annotations.Mapper;
import java.util.Map;
import java.util.List;

@Mapper
public interface KpcNrmSlctnPbancBscMapper {
    
    /**
     * 조건 기반으로 데이터 조회
     * params 검색 조건
     * 조건에 맞는 데이터 목록
     */
    List<Map<String, Object>> queryNrmSlctnPbancBsc(Map<String, Object> params);

    /**
     * params 검색 조건 (키 값)
     * @return 단일 데이터
     */
    Map<String, Object> selectNrmSlctnPbancBsc(Map<String, Object> params);

    /**
     * 데이터 삽입
     * @return 삽입된 행의 수
     */
    int insertNrmSlctnPbancBsc( Map<String, Object> params);

    /**
     * 데이터 삭제 (삭제 구분 변경)
     * @return 삭제된 행의 수
     */
    int deleteNrmSlctnPbancBsc( Map<String, Object> params);

    /**
     * 데이터 수정 (동적 수정)
     * @return 수정된 행의 수
     */
    int updateNrmSlctnPbancBsc( Map<String, Object> params);
}
