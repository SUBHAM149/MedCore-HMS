
package com.medcore.hms.modules.nurse.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.medcore.hms.modules.nurse.dto.request.NurseRequest;
import com.medcore.hms.modules.nurse.dto.response.NurseResponse;
import com.medcore.hms.modules.nurse.service.NurseService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/nurses")
public class NurseController {

    private final NurseService nurseService;

    public NurseController(NurseService nurseService) {
        this.nurseService = nurseService;
    }

    @PostMapping
    public ResponseEntity<NurseResponse> createNurse(
            @Valid @RequestBody NurseRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(nurseService.createNurse(request));
    }

    @GetMapping
    public ResponseEntity<List<NurseResponse>> getAllNurses() {

        return ResponseEntity.ok(nurseService.getAllNurses());
    }

    @GetMapping("/{id}")
    public ResponseEntity<NurseResponse> getNurseById(
            @PathVariable Long id) {

        return ResponseEntity.ok(nurseService.getNurseById(id));
    }

    @GetMapping("/code/{nurseCode}")
    public ResponseEntity<NurseResponse> getNurseByCode(
            @PathVariable String nurseCode) {

        return ResponseEntity.ok(nurseService.getNurseByCode(nurseCode));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<NurseResponse> getNurseByUserId(
            @PathVariable Long userId) {

        return ResponseEntity.ok(nurseService.getNurseByUserId(userId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<NurseResponse> updateNurse(
            @PathVariable Long id,
            @Valid @RequestBody NurseRequest request) {

        return ResponseEntity.ok(nurseService.updateNurse(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNurse(
            @PathVariable Long id) {

        nurseService.deleteNurse(id);

        return ResponseEntity.noContent().build();
    }
}
