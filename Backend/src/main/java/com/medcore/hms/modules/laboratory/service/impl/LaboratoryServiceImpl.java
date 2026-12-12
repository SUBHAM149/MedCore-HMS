
package com.medcore.hms.modules.laboratory.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.modules.laboratory.dto.request.LaboratoryRequest;
import com.medcore.hms.modules.laboratory.dto.response.LaboratoryResponse;
import com.medcore.hms.modules.laboratory.entity.LaboratoryTest;
import com.medcore.hms.modules.laboratory.repository.LaboratoryRepository;
import com.medcore.hms.modules.laboratory.service.LaboratoryService;

@Service
@Transactional
public class LaboratoryServiceImpl implements LaboratoryService {

    private final LaboratoryRepository laboratoryRepository;

    public LaboratoryServiceImpl(LaboratoryRepository laboratoryRepository) {
        this.laboratoryRepository = laboratoryRepository;
    }

    @Override
    public LaboratoryResponse createLaboratoryTest(LaboratoryRequest request) {

        if (laboratoryRepository.existsByTestCode(request.getTestCode())) {
            throw new RuntimeException("Laboratory test code already exists");
        }

        LaboratoryTest test = new LaboratoryTest();

        test.setTestName(request.getTestName());
        test.setTestCode(request.getTestCode());
        test.setDescription(request.getDescription());
        test.setTestPrice(request.getTestPrice());
        test.setSampleType(request.getSampleType());
        test.setStatus(Status.ACTIVE);

        LaboratoryTest savedTest = laboratoryRepository.save(test);

        return mapToResponse(savedTest);
    }

    @Override
    public LaboratoryResponse updateLaboratoryTest(Long id, LaboratoryRequest request) {

        LaboratoryTest test = laboratoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Laboratory test not found with ID: " + id));

        if (!test.getTestCode().equals(request.getTestCode())
                && laboratoryRepository.existsByTestCode(request.getTestCode())) {
            throw new RuntimeException("Laboratory test code already exists");
        }

        test.setTestName(request.getTestName());
        test.setTestCode(request.getTestCode());
        test.setDescription(request.getDescription());
        test.setTestPrice(request.getTestPrice());
        test.setSampleType(request.getSampleType());

        LaboratoryTest updatedTest = laboratoryRepository.save(test);

        return mapToResponse(updatedTest);
    }

    @Override
    @Transactional(readOnly = true)
    public LaboratoryResponse getLaboratoryTestById(Long id) {

        LaboratoryTest test = laboratoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Laboratory test not found with ID: " + id));

        return mapToResponse(test);
    }

    @Override
    @Transactional(readOnly = true)
    public List<LaboratoryResponse> getAllLaboratoryTests() {

        return laboratoryRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LaboratoryResponse> searchLaboratoryTests(String testName) {

        return laboratoryRepository.findByTestNameContainingIgnoreCase(testName)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<LaboratoryResponse> getLaboratoryTestsBySampleType(String sampleType) {

        return laboratoryRepository.findBySampleTypeIgnoreCase(sampleType)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    public void deleteLaboratoryTest(Long id) {

        LaboratoryTest test = laboratoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Laboratory test not found with ID: " + id));

        laboratoryRepository.delete(test);
    }

    private LaboratoryResponse mapToResponse(LaboratoryTest test) {

        return new LaboratoryResponse(
                test.getId(),
                test.getTestName(),
                test.getTestCode(),
                test.getDescription(),
                test.getTestPrice(),
                test.getSampleType(),
                test.getStatus()
        );
    }
}
