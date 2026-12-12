
package com.medcore.hms.modules.prescription.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.prescription.entity.Prescription;

@Repository
public interface PrescriptionRepository
        extends JpaRepository<Prescription, Long> {

    List<Prescription> findByPatient_Id(Long patientId);

    List<Prescription> findByDoctor_Id(Long doctorId);

    List<Prescription> findByPrescriptionDateBetween(
            java.time.LocalDate startDate,
            java.time.LocalDate endDate);
}
