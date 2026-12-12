
package com.medcore.hms.modules.billing.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medcore.hms.modules.billing.dto.request.BillingRequest;
import com.medcore.hms.modules.billing.dto.response.BillingResponse;
import com.medcore.hms.modules.billing.enums.BillingStatus;
import com.medcore.hms.modules.billing.service.BillingService;

@RestController
@RequestMapping("/api/billings")
public class BillingController {

    private final BillingService billingService;

    public BillingController(BillingService billingService) {
        this.billingService = billingService;
    }

    @PostMapping
    public ResponseEntity<BillingResponse> create(
            @RequestBody BillingRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(billingService.create(request));
    }

    @GetMapping
    public ResponseEntity<List<BillingResponse>> getAll() {

        return ResponseEntity.ok(billingService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BillingResponse> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(billingService.getById(id));
    }

    @GetMapping("/invoice/{invoiceNumber}")
    public ResponseEntity<BillingResponse> getByInvoiceNumber(
            @PathVariable String invoiceNumber) {

        return ResponseEntity.ok(
                billingService.getByInvoiceNumber(invoiceNumber));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<BillingResponse>> getByPatientId(
            @PathVariable Long patientId) {

        return ResponseEntity.ok(
                billingService.getByPatientId(patientId));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<BillingResponse>> getByStatus(
            @PathVariable BillingStatus status) {

        return ResponseEntity.ok(
                billingService.getByStatus(status));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BillingResponse> update(
            @PathVariable Long id,
            @RequestBody BillingRequest request) {

        return ResponseEntity.ok(
                billingService.update(id, request));
    }

    @PatchMapping("/{id}/payment")
    public ResponseEntity<BillingResponse> recordPayment(
            @PathVariable Long id,
            @RequestParam BigDecimal amount) {

        return ResponseEntity.ok(
                billingService.recordPayment(id, amount));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id) {

        billingService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
