package com.jinjin.kpcspiserver.kpcnrm.controller;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.jinjin.kpcspiserver.kpcnrm.service.KpcNrmAthlSeService;

import java.util.Map;

@RestController
@RequestMapping("/api/kpcnrm/athl/se")
@AllArgsConstructor
public class KpcNrmAthlSeController {

    private final KpcNrmAthlSeService athlSeService;

    /**
     * 체육인구분 전체 리스트 조회
     * @return 체육인구분 정보 리스트
     */
    @GetMapping("/select-all")
    public ResponseEntity<Map<String, Object>> getAllNrmAthlSe() {
        Map<String, Object> result = athlSeService.selectAllNrmAthlSe();
        return ResponseEntity.ok(result);
    }
}

