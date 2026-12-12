
package com.medcore.hms.modules.medicalrecord.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.medicalrecord.entity.MedicalRecord;
import com.medcore.hms.modules.medicalrecord.enums.RecordStatus;

@Repository
public interface MedicalRecordRepository
        extends JpaRepository<MedicalRecord, Long> {

    Optional<MedicalRecord> findByRecordNumber(String recordNumber);

    boolean existsByRecordNumber(String recordNumber);

    List<MedicalRecord> findByPatientId(Long patientId);

    List<MedicalRecord> findByDoctorId(Long doctorId);

    List<MedicalRecord> findByStatus(RecordStatus status);

    List<MedicalRecord> findAllByOrderByRecordDateDesc();
}
