
package com.medcore.hms.modules.inventory.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.inventory.entity.InventoryItem;

@Repository
public interface InventoryRepository extends JpaRepository<InventoryItem, Long> {

    Optional<InventoryItem> findBySku(String sku);

    boolean existsBySku(String sku);

    List<InventoryItem> findByItemNameContainingIgnoreCase(String itemName);

    List<InventoryItem> findByCategoryIgnoreCase(String category);

    List<InventoryItem> findByQuantityLessThanEqual(Integer quantity);
}
