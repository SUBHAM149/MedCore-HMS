
package com.medcore.hms.modules.doctor.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.doctor.entity.Doctor;
import com.medcore.hms.modules.doctor.enums.Specialization;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {

    Optional<Doctor> findByDoctorCode(String doctorCode);

    Optional<Doctor> findByEmail(String email);

    boolean existsByDoctorCode(String doctorCode);

    boolean existsByEmail(String email);

    List<Doctor> findByDepartmentId(Long departmentId);

    List<Doctor> findByHospitalId(Long hospitalId);

    List<Doctor> findBySpecialization(Specialization specialization);

    List<Doctor> findByIsActive(Boolean isActive);

}
