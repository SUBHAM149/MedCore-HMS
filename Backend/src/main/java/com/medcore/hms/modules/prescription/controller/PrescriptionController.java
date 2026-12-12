
package com.medcore.hms.modules.prescription.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medcore.hms.modules.prescription.dto.PrescriptionRequest;
import com.medcore.hms.modules.prescription.dto.PrescriptionResponse;
import com.medcore.hms.modules.prescription.entity.Prescription;
import com.medcore.hms.modules.prescription.service.PrescriptionService;

@RestController
@RequestMapping("/api/prescriptions")
public class PrescriptionController {

    private final PrescriptionService prescriptionService;

    public PrescriptionController(PrescriptionService prescriptionService) {
        this.prescriptionService = prescriptionService;
    }

    @PostMapping
    public ResponseEntity<PrescriptionResponse> createPrescription(
            @RequestBody PrescriptionRequest request) {

        Prescription prescription =
                prescriptionService.createPrescription(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(convertToResponse(prescription));
    }

    @GetMapping
    public ResponseEntity<List<PrescriptionResponse>> getAllPrescriptions() {

        List<PrescriptionResponse> responses =
                prescriptionService.getAllPrescriptions()
                        .stream()
                        .map(this::convertToResponse)
                        .toList();

        return ResponseEntity.ok(responses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PrescriptionResponse> getPrescriptionById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                convertToResponse(
                        prescriptionService.getPrescriptionById(id)));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<PrescriptionResponse>> getByPatient(
            @PathVariable Long patientId) {

        List<PrescriptionResponse> responses =
                prescriptionService.getPrescriptionsByPatient(patientId)
                        .stream()
                        .map(this::convertToResponse)
                        .toList();

        return ResponseEntity.ok(responses);
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<PrescriptionResponse>> getByDoctor(
            @PathVariable Long doctorId) {

        List<PrescriptionResponse> responses =
                prescriptionService.getPrescriptionsByDoctor(doctorId)
                        .stream()
                        .map(this::convertToResponse)
                        .toList();

        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PrescriptionResponse> updatePrescription(
            @PathVariable Long id,
            @RequestBody PrescriptionRequest request) {

        Prescription prescription =
                prescriptionService.updatePrescription(id, request);

        return ResponseEntity.ok(convertToResponse(prescription));
    }

    private PrescriptionResponse convertToResponse(
            Prescription prescription) {

        PrescriptionResponse response = new PrescriptionResponse();

        response.setId(prescription.getId());
        response.setPatientId(prescription.getPatient().getId());
        response.setDoctorId(prescription.getDoctor().getId());
        response.setPrescriptionDate(prescription.getPrescriptionDate());
        response.setDiagnosis(prescription.getDiagnosis());
        response.setMedicines(prescription.getMedicines());
        response.setInstructions(prescription.getInstructions());
        response.setFollowUpDate(prescription.getFollowUpDate());
        response.setStatus(prescription.getStatus());

        return response;
    }
}
