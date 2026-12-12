
package com.medcore.hms.modules.inventory.service;

import java.util.List;

import com.medcore.hms.modules.inventory.dto.request.InventoryRequest;
import com.medcore.hms.modules.inventory.dto.response.InventoryResponse;

public interface InventoryService {

    InventoryResponse createInventoryItem(InventoryRequest request);

    InventoryResponse updateInventoryItem(Long id, InventoryRequest request);

    InventoryResponse getInventoryItemById(Long id);

    List<InventoryResponse> getAllInventoryItems();

    List<InventoryResponse> searchInventoryItems(String itemName);

    List<InventoryResponse> getInventoryItemsByCategory(String category);

    List<InventoryResponse> getLowStockItems();

    void deleteInventoryItem(Long id);
}
