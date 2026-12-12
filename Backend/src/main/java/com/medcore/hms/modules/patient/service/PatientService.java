
package com.medcore.hms.modules.patient.service;

import java.util.List;

import com.medcore.hms.modules.patient.dto.request.PatientRequest;
import com.medcore.hms.modules.patient.dto.response.PatientResponse;

public interface PatientService {

    PatientResponse createPatient(PatientRequest request);

    PatientResponse getPatientById(Long id);

    PatientResponse getPatientByCode(String patientCode);

    PatientResponse getPatientByUserId(Long userId);

    List<PatientResponse> getPatientsByUserId(Long userId);

    List<PatientResponse> getAllPatients();

    PatientResponse updatePatient(Long id, PatientRequest request);

    void deletePatient(Long id);
}
