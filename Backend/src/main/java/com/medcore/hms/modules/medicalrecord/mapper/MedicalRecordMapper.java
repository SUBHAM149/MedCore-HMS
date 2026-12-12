
package com.medcore.hms.modules.medicalrecord.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.medicalrecord.dto.request.MedicalRecordRequest;
import com.medcore.hms.modules.medicalrecord.dto.response.MedicalRecordResponse;
import com.medcore.hms.modules.medicalrecord.entity.MedicalRecord;
import com.medcore.hms.modules.medicalrecord.enums.RecordStatus;

@Component
public class MedicalRecordMapper {

    public MedicalRecord toEntity(MedicalRecordRequest request) {

        MedicalRecord record = new MedicalRecord();

        record.setRecordNumber(request.getRecordNumber());
        record.setRecordDate(request.getRecordDate());
        record.setSymptoms(request.getSymptoms());
        record.setDiagnosis(request.getDiagnosis());
        record.setTreatmentPlan(request.getTreatmentPlan());
        record.setExaminationNotes(request.getExaminationNotes());
        record.setFollowUpDate(request.getFollowUpDate());

        record.setStatus(
                request.getStatus() == null
                        ? RecordStatus.ACTIVE
                        : request.getStatus());

        return record;
    }

    public MedicalRecordResponse toResponse(MedicalRecord record) {

        MedicalRecordResponse response = new MedicalRecordResponse();

        response.setId(record.getId());

        response.setPatientId(record.getPatient().getId());
        response.setPatientCode(record.getPatient().getPatientCode());

        response.setPatientName(
                record.getPatient().getUser().getFirstName()
                + " "
                + record.getPatient().getUser().getLastName());

        response.setDoctorId(record.getDoctor().getId());

        response.setDoctorName(
                record.getDoctor().getFirstName()
                + " "
                + record.getDoctor().getLastName());

        response.setAppointmentId(
                record.getAppointment() == null
                        ? null
                        : record.getAppointment().getId());

        response.setRecordNumber(record.getRecordNumber());
        response.setRecordDate(record.getRecordDate());
        response.setSymptoms(record.getSymptoms());
        response.setDiagnosis(record.getDiagnosis());
        response.setTreatmentPlan(record.getTreatmentPlan());
        response.setExaminationNotes(record.getExaminationNotes());
        response.setFollowUpDate(record.getFollowUpDate());
        response.setStatus(record.getStatus());
        response.setCreatedAt(record.getCreatedAt());

        return response;
    }
}
