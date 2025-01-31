package com.jinjin.kpcspiserver.kpcnrm.controller;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.jinjin.kpcspiserver.kpcnrm.service.KpcNrmSlctnPbancBscService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/kpcnrm/pbanc/bsc")
@AllArgsConstructor
public class KpcNrmSlctnPbancBscController {

    private final KpcNrmSlctnPbancBscService pbancBscService;
    // 조건 기반으로 데이터 조회
    @GetMapping("/query")
    public ResponseEntity<List<Map<String, Object>>> queryNrmSlctnPbancBsc(@RequestParam Map<String, Object> params) {
        List<Map<String, Object>> result = pbancBscService.queryNrmSlctnPbancBsc(params);
        return ResponseEntity.ok(result);
    }

    // 단일 데이터 조회
    @GetMapping("/select")
    public ResponseEntity<Map<String, Object>> selectNrmSlctnPbancBscByKey(@RequestParam Map<String, Object> params) {
        Map<String, Object> result = pbancBscService.selectNrmSlctnPbancBsc(params);
        return ResponseEntity.ok(result);
    }

    // 데이터 삽입
    @PostMapping("/insert")
    public ResponseEntity<Map<String, Object>> insertNrmSlctnPbancBsc(@RequestBody Map<String, Object> requestBody) {
        Map<String, Object> result = pbancBscService.insertNrmSlctnPbancBsc(requestBody);
        return ResponseEntity.ok(result);
    }

    // 데이터 수정
    @PostMapping("/update")
    public ResponseEntity<Map<String, Object>> updateNrmSlctnPbancBsc(@RequestBody Map<String, Object> requestBody) {
        Map<String, Object> result = pbancBscService.updateNrmSlctnPbancBsc(requestBody);
        return ResponseEntity.ok(result);
    }

    // 데이터 삭제
    @PostMapping("/delete")
    public ResponseEntity<Map<String, Object>> deleteNrmSlctnPbancBsc(@RequestBody Map<String, Object> requestBody) {
        Map<String, Object> result = pbancBscService.deleteNrmSlctnPbancBsc(requestBody);
        return ResponseEntity.ok(result);
    }
}
