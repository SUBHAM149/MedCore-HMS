
package com.medcore.hms.modules.pharmacy.service;

import java.util.List;

import com.medcore.hms.modules.pharmacy.dto.MedicineRequest;
import com.medcore.hms.modules.pharmacy.entity.Medicine;

public interface MedicineService {

    Medicine createMedicine(MedicineRequest request);

    Medicine getMedicineById(Long id);

    List<Medicine> getAllMedicines();

    List<Medicine> searchMedicines(String name);

    List<Medicine> getMedicinesByCategory(String category);

    List<Medicine> getLowStockMedicines(Integer quantity);

    Medicine updateMedicine(Long id, MedicineRequest request);

    Medicine addStock(Long id, Integer quantity);

    Medicine reduceStock(Long id, Integer quantity);

    void deleteMedicine(Long id);
}
