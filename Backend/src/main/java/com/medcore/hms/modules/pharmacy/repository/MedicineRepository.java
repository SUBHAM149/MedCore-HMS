
package com.medcore.hms.modules.pharmacy.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.modules.pharmacy.entity.Medicine;

@Repository
public interface MedicineRepository extends JpaRepository<Medicine, Long> {

    Optional<Medicine> findByMedicineCode(String medicineCode);

    boolean existsByMedicineCode(String medicineCode);

    boolean existsByMedicineCodeAndIdNot(String medicineCode, Long id);

    List<Medicine> findByMedicineNameContainingIgnoreCase(String medicineName);

    List<Medicine> findByCategoryIgnoreCase(String category);

    List<Medicine> findByStatus(Status status);

    List<Medicine> findByStockQuantityLessThanEqual(Integer quantity);
}
