
package com.medcore.hms.modules.laboratory.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.medcore.hms.modules.laboratory.dto.request.LaboratoryRequest;
import com.medcore.hms.modules.laboratory.dto.response.LaboratoryResponse;
import com.medcore.hms.modules.laboratory.service.LaboratoryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/laboratory")
@Validated
public class LaboratoryController {

    private final LaboratoryService laboratoryService;

    public LaboratoryController(LaboratoryService laboratoryService) {
        this.laboratoryService = laboratoryService;
    }

    @PostMapping
    public ResponseEntity<LaboratoryResponse> createLaboratoryTest(
            @Valid @RequestBody LaboratoryRequest request) {

        LaboratoryResponse response =
                laboratoryService.createLaboratoryTest(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LaboratoryResponse> updateLaboratoryTest(
            @PathVariable Long id,
            @Valid @RequestBody LaboratoryRequest request) {

        LaboratoryResponse response =
                laboratoryService.updateLaboratoryTest(id, request);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LaboratoryResponse> getLaboratoryTestById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                laboratoryService.getLaboratoryTestById(id)
        );
    }

    @GetMapping
    public ResponseEntity<List<LaboratoryResponse>> getAllLaboratoryTests() {

        return ResponseEntity.ok(
                laboratoryService.getAllLaboratoryTests()
        );
    }

    @GetMapping("/search")
    public ResponseEntity<List<LaboratoryResponse>> searchLaboratoryTests(
            @RequestParam String testName) {

        return ResponseEntity.ok(
                laboratoryService.searchLaboratoryTests(testName)
        );
    }

    @GetMapping("/sample-type")
    public ResponseEntity<List<LaboratoryResponse>> getLaboratoryTestsBySampleType(
            @RequestParam String sampleType) {

        return ResponseEntity.ok(
                laboratoryService.getLaboratoryTestsBySampleType(sampleType)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLaboratoryTest(
            @PathVariable Long id) {

        laboratoryService.deleteLaboratoryTest(id);

        return ResponseEntity.noContent().build();
    }
}
