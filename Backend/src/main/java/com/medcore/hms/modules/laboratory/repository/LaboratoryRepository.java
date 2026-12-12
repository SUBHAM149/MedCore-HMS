
package com.medcore.hms.modules.laboratory.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.laboratory.entity.LaboratoryTest;
import com.medcore.hms.common.enums.Status;

@Repository
public interface LaboratoryRepository extends JpaRepository<LaboratoryTest, Long> {

    Optional<LaboratoryTest> findByTestCode(String testCode);

    boolean existsByTestCode(String testCode);

    List<LaboratoryTest> findByTestNameContainingIgnoreCase(String testName);

    List<LaboratoryTest> findBySampleTypeIgnoreCase(String sampleType);

    List<LaboratoryTest> findByStatus(Status status);
}
