
package com.medcore.hms.modules.department.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medcore.hms.common.dto.ApiResponse;
import com.medcore.hms.modules.department.dto.request.DepartmentRequest;
import com.medcore.hms.modules.department.dto.response.DepartmentResponse;
import com.medcore.hms.modules.department.service.DepartmentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/departments")
public class DepartmentController {

    private final DepartmentService departmentService;

    public DepartmentController(DepartmentService departmentService) {
        this.departmentService = departmentService;
    }

    // Create department
    @PostMapping
    public ResponseEntity<ApiResponse<DepartmentResponse>> createDepartment(
            @Valid @RequestBody DepartmentRequest request) {

        DepartmentResponse response =
                departmentService.createDepartment(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(
                        true, "Department created successfully", response));
    }

    // Get department by ID
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DepartmentResponse>> getDepartmentById(
            @PathVariable Long id) {

        DepartmentResponse response =
                departmentService.getDepartmentById(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Department fetched successfully", response));
    }

    // Get all departments
    @GetMapping
    public ResponseEntity<ApiResponse<List<DepartmentResponse>>> getAllDepartments() {

        List<DepartmentResponse> response =
                departmentService.getAllDepartments();

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Departments fetched successfully", response));
    }

    // Get departments belonging to a hospital
    @GetMapping("/hospital/{hospitalId}")
    public ResponseEntity<ApiResponse<List<DepartmentResponse>>>
            getDepartmentsByHospital(@PathVariable Long hospitalId) {

        List<DepartmentResponse> response =
                departmentService.getDepartmentsByHospital(hospitalId);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Hospital departments fetched successfully", response));
    }

    // Update department
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DepartmentResponse>> updateDepartment(
            @PathVariable Long id,
            @Valid @RequestBody DepartmentRequest request) {

        DepartmentResponse response =
                departmentService.updateDepartment(id, request);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Department updated successfully", response));
    }

    // Deactivate department
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDepartment(
            @PathVariable Long id) {

        departmentService.deleteDepartment(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Department deactivated successfully", null));
    }
}
