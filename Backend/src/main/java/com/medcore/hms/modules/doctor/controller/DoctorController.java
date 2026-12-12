
package com.medcore.hms.modules.doctor.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medcore.hms.modules.doctor.dto.request.DoctorRequest;
import com.medcore.hms.modules.doctor.dto.response.DoctorResponse;
import com.medcore.hms.modules.doctor.enums.Specialization;
import com.medcore.hms.modules.doctor.service.DoctorService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    // Save Doctor
    @PostMapping
    public ResponseEntity<DoctorResponse> saveDoctor(
            @Valid @RequestBody DoctorRequest request) {

        DoctorResponse response = doctorService.saveDoctor(request);

        return new ResponseEntity<>(
            response, HttpStatus.CREATED
        );
    }

    // Get All Doctors
    @GetMapping
    public ResponseEntity<List<DoctorResponse>> getAllDoctors() {

        return ResponseEntity.ok(
            doctorService.getAllDoctors()
        );
    }

    // Get Doctor By ID
    @GetMapping("/{id}")
    public ResponseEntity<DoctorResponse> getDoctorById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
            doctorService.getDoctorById(id)
        );
    }

    // Update Doctor
    @PutMapping("/{id}")
    public ResponseEntity<DoctorResponse> updateDoctor(
            @PathVariable Long id,
            @Valid @RequestBody DoctorRequest request) {

        return ResponseEntity.ok(
            doctorService.updateDoctor(id, request)
        );
    }

    // Delete Doctor
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDoctor(
            @PathVariable Long id) {

        doctorService.deleteDoctor(id);

        return ResponseEntity.noContent().build();
    }

    // Get Doctors By Department
    @GetMapping("/department/{departmentId}")
    public ResponseEntity<List<DoctorResponse>>
            getDoctorsByDepartment(
                @PathVariable Long departmentId) {

        return ResponseEntity.ok(
            doctorService.getDoctorsByDepartment(departmentId)
        );
    }

    // Get Doctors By Hospital
    @GetMapping("/hospital/{hospitalId}")
    public ResponseEntity<List<DoctorResponse>>
            getDoctorsByHospital(
                @PathVariable Long hospitalId) {

        return ResponseEntity.ok(
            doctorService.getDoctorsByHospital(hospitalId)
        );
    }

    // Get Doctors By Specialization
    @GetMapping("/specialization/{specialization}")
    public ResponseEntity<List<DoctorResponse>>
            getDoctorsBySpecialization(
                @PathVariable Specialization specialization) {

        return ResponseEntity.ok(
            doctorService.getDoctorsBySpecialization(specialization)
        );
    }
}
