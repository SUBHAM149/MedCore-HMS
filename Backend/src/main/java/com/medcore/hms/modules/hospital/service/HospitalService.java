
package com.medcore.hms.modules.hospital.service;

import java.util.List;

import com.medcore.hms.modules.hospital.dto.request.HospitalRequest;
import com.medcore.hms.modules.hospital.dto.response.HospitalResponse;

public interface HospitalService {

    HospitalResponse createHospital(HospitalRequest request);

    HospitalResponse getHospitalById(Long id);

    List<HospitalResponse> getAllHospitals();

    HospitalResponse updateHospital(Long id, HospitalRequest request);

    void deleteHospital(Long id);
}
