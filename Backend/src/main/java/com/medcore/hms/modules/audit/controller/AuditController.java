
package com.medcore.hms.modules.audit.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medcore.hms.modules.audit.dto.request.AuditRequest;
import com.medcore.hms.modules.audit.dto.response.AuditResponse;
import com.medcore.hms.modules.audit.service.AuditService;

@RestController
@RequestMapping("/api/audit")
public class AuditController {

    private final AuditService auditService;

    public AuditController(AuditService auditService) {
        this.auditService = auditService;
    }

    @PostMapping
    public ResponseEntity<AuditResponse> create(
            @RequestBody AuditRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(auditService.create(request));
    }

    @GetMapping
    public ResponseEntity<List<AuditResponse>> getAll() {

        return ResponseEntity.ok(auditService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AuditResponse> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(auditService.getById(id));
    }

    @GetMapping("/entity/{entityName}/{entityId}")
    public ResponseEntity<List<AuditResponse>> getByEntity(
            @PathVariable String entityName,
            @PathVariable Long entityId) {

        return ResponseEntity.ok(
                auditService.getByEntity(entityName, entityId));
    }

    @GetMapping("/user/{performedBy}")
    public ResponseEntity<List<AuditResponse>> getByPerformedBy(
            @PathVariable String performedBy) {

        return ResponseEntity.ok(
                auditService.getByPerformedBy(performedBy));
    }
}
