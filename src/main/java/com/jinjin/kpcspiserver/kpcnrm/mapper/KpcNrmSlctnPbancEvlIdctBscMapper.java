package com.jinjin.kpcspiserver.kpcnrm.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.Map;
import java.util.List;

@Mapper
public interface KpcNrmSlctnPbancEvlIdctBscMapper {

    /**
     * 특정 평가지표 데이터를 조회
     * @param params 검색 조건 (CLS_CD, SLCTN_YR, SLCTN_PBANC_SN)
     * @return 조건에 해당하는 데이터 (HashMap 형태)
     */
    List<Map<String, Object>> selectAllNrmSlctnPbancEvlIdctBsc( Map<String, Object> params);

    /**
     * 특정 평가지표 데이터 한건 조회 
     * @param params 검색 조건 (CLS_CD, SLCTN_YR, SLCTN_PBANC_SN, EVL_IDCT_SN)
     * @return 조건에 해당하는 데이터 (HashMap 형태)
     */
    List<Map<String, Object>> selectNrmSlctnPbancEvlIdctBsc( Map<String, Object> params);

    /**
     * 평가지표 데이터를 삽입
     * @param params 삽입할 데이터
     * @return 삽입된 행의 수
     */
    int insertNrmSlctnPbancEvlIdctBsc( Map<String, Object> params);

    /**
     * 평가지표 데이터를 논리적으로 삭제 (DATA_DEL_YN='Y')
     * @param params 삭제 조건 (CLS_CD, SLCTN_YR, SLCTN_PBANC_SN, EVL_IDCT_SN, DATA_CHG_USER_ID)
     * @return 삭제된 행의 수
     */
    int deleteNrmSlctnPbancEvlIdctBsc( Map<String, Object> params);

    /**
     * 평가지표 데이터를 동적으로 업데이트
     * @param params 업데이트할 데이터 (필드 값이 null이 아닌 경우에만 업데이트)
     * @return 수정된 행의 수
     */
    int updateNrmSlctnPbancEvlIdctBsc( Map<String, Object> params);
}
