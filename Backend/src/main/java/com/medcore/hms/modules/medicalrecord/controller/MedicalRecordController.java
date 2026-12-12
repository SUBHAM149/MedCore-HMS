
package com.medcore.hms.modules.medicalrecord.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medcore.hms.modules.medicalrecord.dto.request.MedicalRecordRequest;
import com.medcore.hms.modules.medicalrecord.dto.response.MedicalRecordResponse;
import com.medcore.hms.modules.medicalrecord.enums.RecordStatus;
import com.medcore.hms.modules.medicalrecord.service.MedicalRecordService;

@RestController
@RequestMapping("/api/medical-records")
public class MedicalRecordController {

    private final MedicalRecordService medicalRecordService;

    public MedicalRecordController(
            MedicalRecordService medicalRecordService) {
        this.medicalRecordService = medicalRecordService;
    }

    @PostMapping
    public ResponseEntity<MedicalRecordResponse> create(
            @RequestBody MedicalRecordRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(medicalRecordService.create(request));
    }

    @GetMapping
    public ResponseEntity<List<MedicalRecordResponse>> getAll() {

        return ResponseEntity.ok(medicalRecordService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<MedicalRecordResponse> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                medicalRecordService.getById(id));
    }

    @GetMapping("/number/{recordNumber}")
    public ResponseEntity<MedicalRecordResponse> getByRecordNumber(
            @PathVariable String recordNumber) {

        return ResponseEntity.ok(
                medicalRecordService.getByRecordNumber(recordNumber));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<MedicalRecordResponse>> getByPatientId(
            @PathVariable Long patientId) {

        return ResponseEntity.ok(
                medicalRecordService.getByPatientId(patientId));
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<MedicalRecordResponse>> getByDoctorId(
            @PathVariable Long doctorId) {

        return ResponseEntity.ok(
                medicalRecordService.getByDoctorId(doctorId));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<MedicalRecordResponse>> getByStatus(
            @PathVariable RecordStatus status) {

        return ResponseEntity.ok(
                medicalRecordService.getByStatus(status));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MedicalRecordResponse> update(
            @PathVariable Long id,
            @RequestBody MedicalRecordRequest request) {

        return ResponseEntity.ok(
                medicalRecordService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id) {

        medicalRecordService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
