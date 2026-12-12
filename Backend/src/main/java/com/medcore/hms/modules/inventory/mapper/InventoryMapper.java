
package com.medcore.hms.modules.inventory.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.modules.inventory.dto.request.InventoryRequest;
import com.medcore.hms.modules.inventory.dto.response.InventoryResponse;
import com.medcore.hms.modules.inventory.entity.InventoryItem;

@Component
public class InventoryMapper {

    public InventoryItem toEntity(InventoryRequest request) {

        if (request == null) {
            return null;
        }

        InventoryItem item = new InventoryItem();

        item.setItemName(request.getItemName());
        item.setSku(request.getSku());
        item.setCategory(request.getCategory());
        item.setQuantity(request.getQuantity());
        item.setReorderLevel(request.getReorderLevel());
        item.setUnitPrice(request.getUnitPrice());
        item.setStatus(Status.ACTIVE);

        return item;
    }

    public void updateEntity(
            InventoryItem item,
            InventoryRequest request) {

        if (item == null || request == null) {
            return;
        }

        item.setItemName(request.getItemName());
        item.setSku(request.getSku());
        item.setCategory(request.getCategory());
        item.setQuantity(request.getQuantity());
        item.setReorderLevel(request.getReorderLevel());
        item.setUnitPrice(request.getUnitPrice());
    }

    public InventoryResponse toResponse(InventoryItem item) {

        if (item == null) {
            return null;
        }

        InventoryResponse response = new InventoryResponse();

        response.setId(item.getId());
        response.setItemName(item.getItemName());
        response.setSku(item.getSku());
        response.setCategory(item.getCategory());
        response.setQuantity(item.getQuantity());
        response.setReorderLevel(item.getReorderLevel());
        response.setUnitPrice(item.getUnitPrice());
        response.setStatus(item.getStatus());

        return response;
    }
}
