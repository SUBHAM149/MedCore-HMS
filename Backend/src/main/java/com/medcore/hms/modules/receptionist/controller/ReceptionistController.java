
package com.medcore.hms.modules.receptionist.controller;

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

import com.medcore.hms.modules.receptionist.dto.request.ReceptionistRequest;
import com.medcore.hms.modules.receptionist.dto.response.ReceptionistResponse;
import com.medcore.hms.modules.receptionist.service.ReceptionistService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/receptionists")
public class ReceptionistController {

    private final ReceptionistService receptionistService;

    public ReceptionistController(ReceptionistService receptionistService) {
        this.receptionistService = receptionistService;
    }

    @PostMapping
    public ResponseEntity<ReceptionistResponse> createReceptionist(
            @Valid @RequestBody ReceptionistRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(receptionistService.createReceptionist(request));
    }

    @GetMapping
    public ResponseEntity<List<ReceptionistResponse>> getAllReceptionists() {

        return ResponseEntity.ok(
                receptionistService.getAllReceptionists());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReceptionistResponse> getReceptionistById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                receptionistService.getReceptionistById(id));
    }

    @GetMapping("/code/{receptionistCode}")
    public ResponseEntity<ReceptionistResponse> getReceptionistByCode(
            @PathVariable String receptionistCode) {

        return ResponseEntity.ok(
                receptionistService.getReceptionistByCode(receptionistCode));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ReceptionistResponse> getReceptionistByUserId(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                receptionistService.getReceptionistByUserId(userId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ReceptionistResponse> updateReceptionist(
            @PathVariable Long id,
            @Valid @RequestBody ReceptionistRequest request) {

        return ResponseEntity.ok(
                receptionistService.updateReceptionist(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReceptionist(
            @PathVariable Long id) {

        receptionistService.deleteReceptionist(id);

        return ResponseEntity.noContent().build();
    }
}
