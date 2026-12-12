
package com.medcore.hms.modules.pharmacy.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.medcore.hms.modules.pharmacy.dto.MedicineRequest;
import com.medcore.hms.modules.pharmacy.entity.Medicine;
import com.medcore.hms.modules.pharmacy.service.MedicineService;

@RestController
@RequestMapping("/api/pharmacy/medicines")
public class MedicineController {

    private final MedicineService medicineService;

    public MedicineController(MedicineService medicineService) {
        this.medicineService = medicineService;
    }

    @PostMapping
    public ResponseEntity<Medicine> createMedicine(
            @RequestBody MedicineRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(medicineService.createMedicine(request));
    }

    @GetMapping
    public ResponseEntity<List<Medicine>> getAllMedicines(
            @RequestParam(required = false) String name) {

        return ResponseEntity.ok(medicineService.searchMedicines(name));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Medicine> getMedicineById(
            @PathVariable Long id) {

        return ResponseEntity.ok(medicineService.getMedicineById(id));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<Medicine>> getMedicinesByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                medicineService.getMedicinesByCategory(category));
    }

    @GetMapping("/low-stock")
    public ResponseEntity<List<Medicine>> getLowStockMedicines(
            @RequestParam(defaultValue = "10") Integer quantity) {

        return ResponseEntity.ok(
                medicineService.getLowStockMedicines(quantity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Medicine> updateMedicine(
            @PathVariable Long id,
            @RequestBody MedicineRequest request) {

        return ResponseEntity.ok(
                medicineService.updateMedicine(id, request));
    }

    @PatchMapping("/{id}/stock/add")
    public ResponseEntity<Medicine> addStock(
            @PathVariable Long id,
            @RequestParam Integer quantity) {

        return ResponseEntity.ok(
                medicineService.addStock(id, quantity));
    }

    @PatchMapping("/{id}/stock/reduce")
    public ResponseEntity<Medicine> reduceStock(
            @PathVariable Long id,
            @RequestParam Integer quantity) {

        return ResponseEntity.ok(
                medicineService.reduceStock(id, quantity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMedicine(
            @PathVariable Long id) {

        medicineService.deleteMedicine(id);

        return ResponseEntity.noContent().build();
    }
}
