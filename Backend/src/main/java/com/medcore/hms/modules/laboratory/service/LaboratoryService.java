
package com.medcore.hms.modules.laboratory.service;

import java.util.List;

import com.medcore.hms.modules.laboratory.dto.request.LaboratoryRequest;
import com.medcore.hms.modules.laboratory.dto.response.LaboratoryResponse;

public interface LaboratoryService {

    LaboratoryResponse createLaboratoryTest(LaboratoryRequest request);

    LaboratoryResponse updateLaboratoryTest(Long id, LaboratoryRequest request);

    LaboratoryResponse getLaboratoryTestById(Long id);

    List<LaboratoryResponse> getAllLaboratoryTests();

    List<LaboratoryResponse> searchLaboratoryTests(String testName);

    List<LaboratoryResponse> getLaboratoryTestsBySampleType(String sampleType);

    void deleteLaboratoryTest(Long id);
}
