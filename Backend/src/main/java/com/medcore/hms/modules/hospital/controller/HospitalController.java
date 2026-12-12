
package com.medcore.hms.modules.hospital.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medcore.hms.common.dto.ApiResponse;
import com.medcore.hms.modules.hospital.dto.request.HospitalRequest;
import com.medcore.hms.modules.hospital.dto.response.HospitalResponse;
import com.medcore.hms.modules.hospital.service.HospitalService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/hospitals")
public class HospitalController {

    private final HospitalService hospitalService;

    public HospitalController(HospitalService hospitalService) {
        this.hospitalService = hospitalService;
    }

    // Create hospital
    @PostMapping
    public ResponseEntity<ApiResponse<HospitalResponse>> createHospital(
            @Valid @RequestBody HospitalRequest request) {

        HospitalResponse response =
                hospitalService.createHospital(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(
                        true, "Hospital created successfully", response));
    }

    // Get hospital by ID
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<HospitalResponse>> getHospitalById(
            @PathVariable Long id) {

        HospitalResponse response =
                hospitalService.getHospitalById(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Hospital fetched successfully", response));
    }

    // Get all hospitals
    @GetMapping
    public ResponseEntity<ApiResponse<List<HospitalResponse>>> getAllHospitals() {

        List<HospitalResponse> response =
                hospitalService.getAllHospitals();

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Hospitals fetched successfully", response));
    }

    // Update hospital
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<HospitalResponse>> updateHospital(
            @PathVariable Long id,
            @Valid @RequestBody HospitalRequest request) {

        HospitalResponse response =
                hospitalService.updateHospital(id, request);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Hospital updated successfully", response));
    }

    // Deactivate hospital
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteHospital(
            @PathVariable Long id) {

        hospitalService.deleteHospital(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Hospital deactivated successfully", null));
    }
}
