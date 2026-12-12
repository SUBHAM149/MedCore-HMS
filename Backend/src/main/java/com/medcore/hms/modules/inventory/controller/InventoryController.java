
package com.medcore.hms.modules.inventory.controller;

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

import com.medcore.hms.modules.inventory.dto.request.InventoryRequest;
import com.medcore.hms.modules.inventory.dto.response.InventoryResponse;
import com.medcore.hms.modules.inventory.service.InventoryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/inventory")
@Validated
public class InventoryController {

    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @PostMapping
    public ResponseEntity<InventoryResponse> createInventoryItem(
            @Valid @RequestBody InventoryRequest request) {

        InventoryResponse response =
                inventoryService.createInventoryItem(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<InventoryResponse> updateInventoryItem(
            @PathVariable Long id,
            @Valid @RequestBody InventoryRequest request) {

        InventoryResponse response =
                inventoryService.updateInventoryItem(id, request);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<InventoryResponse> getInventoryItemById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                inventoryService.getInventoryItemById(id)
        );
    }

    @GetMapping
    public ResponseEntity<List<InventoryResponse>> getAllInventoryItems() {

        return ResponseEntity.ok(
                inventoryService.getAllInventoryItems()
        );
    }

    @GetMapping("/search")
    public ResponseEntity<List<InventoryResponse>> searchInventoryItems(
            @RequestParam String itemName) {

        return ResponseEntity.ok(
                inventoryService.searchInventoryItems(itemName)
        );
    }

    @GetMapping("/category")
    public ResponseEntity<List<InventoryResponse>> getItemsByCategory(
            @RequestParam String category) {

        return ResponseEntity.ok(
                inventoryService.getInventoryItemsByCategory(category)
        );
    }

    @GetMapping("/low-stock")
    public ResponseEntity<List<InventoryResponse>> getLowStockItems() {

        return ResponseEntity.ok(
                inventoryService.getLowStockItems()
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInventoryItem(
            @PathVariable Long id) {

        inventoryService.deleteInventoryItem(id);

        return ResponseEntity.noContent().build();
    }
}
