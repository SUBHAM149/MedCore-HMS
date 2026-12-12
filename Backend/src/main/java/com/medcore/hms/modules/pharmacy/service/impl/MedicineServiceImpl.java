
package com.medcore.hms.modules.pharmacy.service.impl;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.modules.audit.enums.AuditAction;
import com.medcore.hms.modules.audit.service.AuditLogger;
import com.medcore.hms.modules.pharmacy.dto.MedicineRequest;
import com.medcore.hms.modules.pharmacy.entity.Medicine;
import com.medcore.hms.modules.pharmacy.repository.MedicineRepository;
import com.medcore.hms.modules.pharmacy.service.MedicineService;

@Service
@Transactional
public class MedicineServiceImpl implements MedicineService {

    private final MedicineRepository medicineRepository;
    private final AuditLogger auditLogger;

    public MedicineServiceImpl(
            MedicineRepository medicineRepository,
            AuditLogger auditLogger) {
        this.medicineRepository = medicineRepository;
        this.auditLogger = auditLogger;
    }

    // CREATE MEDICINE
    @Override
    public Medicine createMedicine(MedicineRequest request) {

        validateRequest(request);

        if (medicineRepository.existsByMedicineCode(request.getMedicineCode())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Medicine code already exists");
        }

        Medicine medicine = new Medicine();
        copyRequestToEntity(request, medicine);

        if (medicine.getStatus() == null) {
            medicine.setStatus(Status.ACTIVE);
        }

        Medicine savedMedicine = medicineRepository.save(medicine);

        auditLogger.log(
                AuditAction.CREATE,
                "MEDICINE",
                savedMedicine.getId(),
                "SYSTEM",
                "New medicine added: " + savedMedicine.getMedicineName(),
                "127.0.0.1"
        );

        return savedMedicine;
    }

    // GET MEDICINE BY ID
    @Override
    @Transactional(readOnly = true)
    public Medicine getMedicineById(Long id) {
        return findMedicine(id);
    }

    // GET ALL MEDICINES
    @Override
    @Transactional(readOnly = true)
    public List<Medicine> getAllMedicines() {
        return medicineRepository.findAll();
    }

    // SEARCH MEDICINES
    @Override
    @Transactional(readOnly = true)
    public List<Medicine> searchMedicines(String name) {

        if (name == null || name.trim().isEmpty()) {
            return medicineRepository.findAll();
        }

        return medicineRepository.findByMedicineNameContainingIgnoreCase(
                name.trim());
    }

    // GET MEDICINES BY CATEGORY
    @Override
    @Transactional(readOnly = true)
    public List<Medicine> getMedicinesByCategory(String category) {

        if (category == null || category.trim().isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Category is required");
        }

        return medicineRepository.findByCategoryIgnoreCase(category.trim());
    }

    // GET LOW STOCK MEDICINES
    @Override
    @Transactional(readOnly = true)
    public List<Medicine> getLowStockMedicines(Integer quantity) {

        if (quantity == null || quantity < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Quantity must be zero or greater");
        }

        return medicineRepository.findByStockQuantityLessThanEqual(quantity);
    }

    // UPDATE MEDICINE
    @Override
    public Medicine updateMedicine(Long id, MedicineRequest request) {

        validateRequest(request);

        Medicine medicine = findMedicine(id);

        if (medicineRepository.existsByMedicineCodeAndIdNot(
                request.getMedicineCode(), id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Medicine code already exists");
        }

        copyRequestToEntity(request, medicine);

        Medicine updatedMedicine = medicineRepository.save(medicine);

        auditLogger.log(
                AuditAction.UPDATE,
                "MEDICINE",
                updatedMedicine.getId(),
                "SYSTEM",
                "Medicine details updated: " + updatedMedicine.getMedicineName(),
                "127.0.0.1"
        );

        return updatedMedicine;
    }

    // ADD STOCK
    @Override
    public Medicine addStock(Long id, Integer quantity) {

        validateStockQuantity(quantity);

        Medicine medicine = findMedicine(id);

        medicine.setStockQuantity(
                medicine.getStockQuantity() + quantity);

        Medicine updatedMedicine = medicineRepository.save(medicine);

        auditLogger.log(
                AuditAction.UPDATE,
                "MEDICINE",
                updatedMedicine.getId(),
                "SYSTEM",
                quantity + " units added to medicine stock: "
                        + updatedMedicine.getMedicineName(),
                "127.0.0.1"
        );

        return updatedMedicine;
    }

    // REDUCE STOCK
    @Override
    public Medicine reduceStock(Long id, Integer quantity) {

        validateStockQuantity(quantity);

        Medicine medicine = findMedicine(id);

        if (medicine.getStockQuantity() < quantity) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Insufficient medicine stock");
        }

        medicine.setStockQuantity(
                medicine.getStockQuantity() - quantity);

        Medicine updatedMedicine = medicineRepository.save(medicine);

        auditLogger.log(
                AuditAction.UPDATE,
                "MEDICINE",
                updatedMedicine.getId(),
                "SYSTEM",
                quantity + " units removed from medicine stock: "
                        + updatedMedicine.getMedicineName(),
                "127.0.0.1"
        );

        return updatedMedicine;
    }

    // DELETE MEDICINE
    @Override
    public void deleteMedicine(Long id) {

        Medicine medicine = findMedicine(id);
        medicineRepository.delete(medicine);
    }

    private Medicine findMedicine(Long id) {

        return medicineRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Medicine not found with ID: " + id));
    }

    private void validateRequest(MedicineRequest request) {

        if (request == null
                || request.getMedicineName() == null
                || request.getMedicineName().trim().isEmpty()
                || request.getMedicineCode() == null
                || request.getMedicineCode().trim().isEmpty()
                || request.getUnitPrice() == null
                || request.getUnitPrice().signum() < 0
                || request.getStockQuantity() == null
                || request.getStockQuantity() < 0) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please provide valid medicine details");
        }
    }

    private void validateStockQuantity(Integer quantity) {

        if (quantity == null || quantity <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Stock quantity must be greater than zero");
        }
    }

    private void copyRequestToEntity(
            MedicineRequest request, Medicine medicine) {

        medicine.setMedicineName(request.getMedicineName().trim());
        medicine.setMedicineCode(request.getMedicineCode().trim());
        medicine.setCategory(request.getCategory());
        medicine.setManufacturer(request.getManufacturer());
        medicine.setUnitPrice(request.getUnitPrice());
        medicine.setStockQuantity(request.getStockQuantity());
        medicine.setExpiryDate(request.getExpiryDate());

        if (request.getStatus() != null) {
            medicine.setStatus(request.getStatus());
        }
    }
}
