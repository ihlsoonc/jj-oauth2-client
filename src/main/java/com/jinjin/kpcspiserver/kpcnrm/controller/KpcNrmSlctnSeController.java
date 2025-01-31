package com.jinjin.kpcspiserver.kpcnrm.controller;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.jinjin.kpcspiserver.kpcnrm.service.KpcNrmSlctnSeService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/kpcnrm/slctn/se")
@AllArgsConstructor
public class KpcNrmSlctnSeController {

    private final KpcNrmSlctnSeService kpcNrmSlctnSeService;

    /**
     * 체육인구분 전체 리스트 조회
     * @return 체육인구분 정보 리스트
     */
    @GetMapping("/select-all")
    public ResponseEntity<List<Map<String, Object>>> getAllNrmAthlSe() {
        List<Map<String, Object>> result = kpcNrmSlctnSeService.selectAllNrmAthlSe();
        return ResponseEntity.ok(result);
    }
}

