
package com.medcore.hms.modules.inventory.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.inventory.dto.request.InventoryRequest;
import com.medcore.hms.modules.inventory.dto.response.InventoryResponse;
import com.medcore.hms.modules.inventory.entity.InventoryItem;
import com.medcore.hms.modules.inventory.mapper.InventoryMapper;
import com.medcore.hms.modules.inventory.repository.InventoryRepository;
import com.medcore.hms.modules.inventory.service.InventoryService;

@Service
@Transactional
public class InventoryServiceImpl implements InventoryService {

    private final InventoryRepository inventoryRepository;
    private final InventoryMapper inventoryMapper;

    public InventoryServiceImpl(
            InventoryRepository inventoryRepository,
            InventoryMapper inventoryMapper) {

        this.inventoryRepository = inventoryRepository;
        this.inventoryMapper = inventoryMapper;
    }

    @Override
    public InventoryResponse createInventoryItem(InventoryRequest request) {

        if (inventoryRepository.existsBySku(request.getSku())) {
            throw new IllegalArgumentException(
                    "Inventory item already exists with SKU: " + request.getSku()
            );
        }

        InventoryItem item = inventoryMapper.toEntity(request);

        InventoryItem savedItem = inventoryRepository.save(item);

        return inventoryMapper.toResponse(savedItem);
    }

    @Override
    public InventoryResponse updateInventoryItem(
            Long id, InventoryRequest request) {

        InventoryItem item = inventoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Inventory item not found with ID: " + id
                ));

        inventoryRepository.findBySku(request.getSku())
                .filter(existingItem -> !existingItem.getId().equals(id))
                .ifPresent(existingItem -> {
                    throw new IllegalArgumentException(
                            "SKU already exists: " + request.getSku()
                    );
                });

        inventoryMapper.updateEntity(item, request);

        InventoryItem updatedItem = inventoryRepository.save(item);

        return inventoryMapper.toResponse(updatedItem);
    }

    @Override
    @Transactional(readOnly = true)
    public InventoryResponse getInventoryItemById(Long id) {

        InventoryItem item = inventoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Inventory item not found with ID: " + id
                ));

        return inventoryMapper.toResponse(item);
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> getAllInventoryItems() {

        return inventoryRepository.findAll()
                .stream()
                .map(inventoryMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> searchInventoryItems(String itemName) {

        return inventoryRepository
                .findByItemNameContainingIgnoreCase(itemName)
                .stream()
                .map(inventoryMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> getInventoryItemsByCategory(
            String category) {

        return inventoryRepository.findByCategoryIgnoreCase(category)
                .stream()
                .map(inventoryMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<InventoryResponse> getLowStockItems() {

        return inventoryRepository.findAll()
                .stream()
                .filter(item -> item.getQuantity() != null
                        && item.getReorderLevel() != null
                        && item.getQuantity() <= item.getReorderLevel())
                .map(inventoryMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteInventoryItem(Long id) {

        InventoryItem item = inventoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Inventory item not found with ID: " + id
                ));

        inventoryRepository.delete(item);
    }
}
