
package com.medcore.hms.modules.medicalrecord.service;

import java.util.List;

import com.medcore.hms.modules.medicalrecord.dto.request.MedicalRecordRequest;
import com.medcore.hms.modules.medicalrecord.dto.response.MedicalRecordResponse;
import com.medcore.hms.modules.medicalrecord.enums.RecordStatus;

public interface MedicalRecordService {

    MedicalRecordResponse create(MedicalRecordRequest request);

    MedicalRecordResponse getById(Long id);

    MedicalRecordResponse getByRecordNumber(String recordNumber);

    List<MedicalRecordResponse> getAll();

    List<MedicalRecordResponse> getByPatientId(Long patientId);

    List<MedicalRecordResponse> getByDoctorId(Long doctorId);

    List<MedicalRecordResponse> getByStatus(RecordStatus status);

    MedicalRecordResponse update(Long id, MedicalRecordRequest request);

    void delete(Long id);
}
