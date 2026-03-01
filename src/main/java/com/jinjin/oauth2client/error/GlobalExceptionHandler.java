package com.jinjin.oauth2client.error;

import com.jinjin.oauth2client.error.dto.ErrorResponse;
import com.jinjin.oauth2client.error.service.AppException;
import com.jinjin.oauth2client.error.service.ErrorCode;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * ✅ 1) 애플리케이션 표준 예외
     */
    @ExceptionHandler(AppException.class)
    public ResponseEntity<ErrorResponse> handleAppException(AppException ex, HttpServletRequest request) {

        ErrorCode code = ex.getCode();
        HttpStatus status = code.status();

        logByStatus(status, "AppException", request.getRequestURI(), ex, code);

        String message = safeMessage(ex.getMessage(), code.defaultMessage());
        return build(status, status.getReasonPhrase(), message, request.getRequestURI());
    }

    /**
     * ✅ 2) 예상 못한 예외
     * - 내부 정보 노출 방지: 클라이언트에는 고정 메시지
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleAll(Exception ex, HttpServletRequest request) {

        HttpStatus status = HttpStatus.INTERNAL_SERVER_ERROR;

        // 서버 에러는 stacktrace 포함
        log.error("💥 UnhandledException status={} path={} msg={}",
                status.value(), request.getRequestURI(), ex.getMessage(), ex);

        return build(status, status.getReasonPhrase(), "서버 내부 오류가 발생했습니다.", request.getRequestURI());
    }

    // =========================
    // 공통 유틸
    // =========================

    private ResponseEntity<ErrorResponse> build(HttpStatus status, String error, String message, String path) {
        return ResponseEntity.status(status)
                .body(ErrorResponse.of(status.value(), error, message, path));
    }

    private void logByStatus(HttpStatus status, String type, String path, Exception ex, ErrorCode code) {
        if (status.is5xxServerError()) {
            log.error("❌ {} status={} code={} path={} msg={}",
                    type, status.value(), code.name(), path, ex.getMessage(), ex);
        } else {
            log.warn("⚠️ {} status={} code={} path={} msg={}",
                    type, status.value(), code.name(), path, ex.getMessage());
        }
    }

    private String safeMessage(String primary, String fallback) {
        if (primary != null && !primary.isBlank()) return primary;
        if (fallback != null && !fallback.isBlank()) return fallback;
        return "에러가 발생했습니다.";
    }
}