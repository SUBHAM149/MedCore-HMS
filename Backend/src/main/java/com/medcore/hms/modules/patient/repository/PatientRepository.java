
package com.medcore.hms.modules.patient.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.patient.entity.Patient;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {

    Optional<Patient> findByPatientCode(String patientCode);

    // One user can have multiple patient records
    List<Patient> findAllByUserId(Long userId);

    // Returns the first patient for existing single-result API compatibility
    Optional<Patient> findFirstByUserIdOrderByIdAsc(Long userId);

    boolean existsByPatientCode(String patientCode);
}
