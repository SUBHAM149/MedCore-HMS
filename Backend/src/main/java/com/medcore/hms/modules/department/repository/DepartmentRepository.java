
package com.medcore.hms.modules.department.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.department.entity.Department;

@Repository
public interface DepartmentRepository
        extends JpaRepository<Department, Long> {

    List<Department> findByHospital_Id(Long hospitalId);

    boolean existsByNameIgnoreCaseAndHospital_Id(
            String name, Long hospitalId);

    boolean existsByNameIgnoreCaseAndHospital_IdAndIdNot(
            String name, Long hospitalId, Long id);
}
