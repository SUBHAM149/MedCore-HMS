
package com.medcore.hms.modules.patient.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.medcore.hms.modules.patient.dto.request.PatientRequest;
import com.medcore.hms.modules.patient.dto.response.PatientResponse;
import com.medcore.hms.modules.patient.service.PatientService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @PostMapping
    public ResponseEntity<PatientResponse> createPatient(
            @Valid @RequestBody PatientRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(patientService.createPatient(request));
    }

    @GetMapping
    public ResponseEntity<List<PatientResponse>> getAllPatients() {
        return ResponseEntity.ok(patientService.getAllPatients());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PatientResponse> getPatientById(
            @PathVariable Long id) {
        return ResponseEntity.ok(patientService.getPatientById(id));
    }

    @GetMapping("/code/{patientCode}")
    public ResponseEntity<PatientResponse> getPatientByCode(
            @PathVariable String patientCode) {
        return ResponseEntity.ok(patientService.getPatientByCode(patientCode));
    }

    // Returns the first patient belonging to this user
    @GetMapping("/user/{userId}")
    public ResponseEntity<PatientResponse> getPatientByUserId(
            @PathVariable Long userId) {
        return ResponseEntity.ok(patientService.getPatientByUserId(userId));
    }

    // Returns all patients belonging to this user
    @GetMapping("/user/{userId}/all")
    public ResponseEntity<List<PatientResponse>> getPatientsByUserId(
            @PathVariable Long userId) {
        return ResponseEntity.ok(patientService.getPatientsByUserId(userId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PatientResponse> updatePatient(
            @PathVariable Long id,
            @Valid @RequestBody PatientRequest request) {
        return ResponseEntity.ok(patientService.updatePatient(id, request));
    }
}
