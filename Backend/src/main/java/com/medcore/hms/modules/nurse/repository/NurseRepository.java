
package com.medcore.hms.modules.nurse.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.nurse.entity.Nurse;

@Repository
public interface NurseRepository extends JpaRepository<Nurse, Long> {

    Optional<Nurse> findByNurseCode(String nurseCode);

    Optional<Nurse> findByUserId(Long userId);

    boolean existsByNurseCode(String nurseCode);

    boolean existsByUserId(Long userId);
}
