
package com.medcore.hms.modules.role.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medcore.hms.common.dto.ApiResponse;
import com.medcore.hms.modules.role.dto.request.RoleRequest;
import com.medcore.hms.modules.role.dto.response.RoleResponse;
import com.medcore.hms.modules.role.service.RoleService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/roles")
public class RoleController {

    private final RoleService roleService;

    public RoleController(RoleService roleService) {
        this.roleService = roleService;
    }

    // Create role
    @PostMapping
    public ResponseEntity<ApiResponse<RoleResponse>> createRole(
            @Valid @RequestBody RoleRequest request) {

        RoleResponse response = roleService.createRole(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(
                        true, "Role created successfully", response));
    }

    // Get role by ID
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<RoleResponse>> getRoleById(
            @PathVariable Long id) {

        RoleResponse response = roleService.getRoleById(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Role fetched successfully", response));
    }

    // Get all roles
    @GetMapping
    public ResponseEntity<ApiResponse<List<RoleResponse>>> getAllRoles() {

        List<RoleResponse> response = roleService.getAllRoles();

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Roles fetched successfully", response));
    }

    // Update role
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<RoleResponse>> updateRole(
            @PathVariable Long id,
            @Valid @RequestBody RoleRequest request) {

        RoleResponse response = roleService.updateRole(id, request);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Role updated successfully", response));
    }

    // Deactivate role
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteRole(
            @PathVariable Long id) {

        roleService.deleteRole(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true, "Role deactivated successfully", null));
    }
}
