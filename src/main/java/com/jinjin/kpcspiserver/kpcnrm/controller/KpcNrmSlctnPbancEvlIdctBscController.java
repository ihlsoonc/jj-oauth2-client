package com.jinjin.kpcspiserver.kpcnrm.controller;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.jinjin.kpcspiserver.kpcnrm.service.KpcNrmSlctnPbancEvlIdctBscService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/kpcnrm/pbanc/evl")
@AllArgsConstructor
public class KpcNrmSlctnPbancEvlIdctBscController {

    private final KpcNrmSlctnPbancEvlIdctBscService pbancEvlService;

    // 조건 기반으로 데이터 조회
    @GetMapping("/select-all")
    public ResponseEntity<List<Map<String, Object>>> queryNrmSlctnPbancEvlIdct(@RequestParam Map<String, Object> params) {
        List<Map<String, Object>> result = pbancEvlService.selectAllNrmSlctnPbancEvlIdctBsc(params);
        return ResponseEntity.ok(result);
    }

    // 단일 데이터 조회
    @GetMapping("/select")
    public ResponseEntity<Map<String, Object>> selectNrmSlctnPbancEvlIdctByKey(@RequestParam Map<String, Object> params) {
        Map<String, Object> result = pbancEvlService.selectNrmSlctnPbancEvlIdctBsc(params);
        return ResponseEntity.ok(result);
    }

    // 데이터 삽입
    @PostMapping("/insert")
    public ResponseEntity<Map<String, Object>> insertNrmSlctnPbancEvlIdct(@RequestBody Map<String, Object> requestBody) {
        Map<String, Object> result = pbancEvlService.insertNrmSlctnPbancEvlIdctBsc(requestBody);
        return ResponseEntity.ok(result);
    }

    //일괄 삭제 및 삽입
    @PostMapping("/batch-insert")
    public ResponseEntity<Map<String, Object>> batchInsertNrmSlctnPbancEvlIdct(@RequestBody List<Map<String, Object>> requestBody) {
        Map<String, Object> result = pbancEvlService.batchInsertNrmSlctnPbancEvlIdctBsc(requestBody);
        return ResponseEntity.ok(result);
    }

    //일괄 삭제
    @PostMapping("/batch-delete")
    public ResponseEntity<Map<String, Object>> batchDeleteNrmSlctnPbancEvlIdct(@RequestBody Map<String, Object> requestBody) {
        Map<String, Object> result = pbancEvlService.batchDeleteNrmSlctnPbancEvlIdctBsc(requestBody);
        return ResponseEntity.ok(result);
    }

    // 데이터 수정
    @PostMapping("/update")
    public ResponseEntity<Map<String, Object>> updateNrmSlctnPbancEvlIdct(@RequestBody Map<String, Object> requestBody) {
        Map<String, Object> result = pbancEvlService.updateNrmSlctnPbancEvlIdctBsc(requestBody);
        return ResponseEntity.ok(result);
    }

    // 데이터 삭제
    @PostMapping("/delete")
    public ResponseEntity<Map<String, Object>> deleteNrmSlctnPbancEvlIdct(@RequestBody Map<String, Object> requestBody) {
        Map<String, Object> result = pbancEvlService.deleteNrmSlctnPbancEvlIdctBsc(requestBody);
        return ResponseEntity.ok(result);
    }
}
