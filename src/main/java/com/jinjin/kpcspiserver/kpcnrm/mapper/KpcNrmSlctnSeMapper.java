package com.jinjin.kpcspiserver.kpcnrm.mapper;

import org.apache.ibatis.annotations.Mapper;
import java.util.List;
import java.util.Map;

@Mapper
public interface KpcNrmSlctnSeMapper {

    /**
     * 체육인구분 전체 리스트 조회
     * @return 체육인구분 정보를 담은 리스트
     */
    List<Map<String, Object>> selectAllNrmSlctnSe();
}
