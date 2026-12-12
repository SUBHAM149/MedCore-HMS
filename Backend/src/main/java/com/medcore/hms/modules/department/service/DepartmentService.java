
package com.medcore.hms.modules.department.service;

import java.util.List;

import com.medcore.hms.modules.department.dto.request.DepartmentRequest;
import com.medcore.hms.modules.department.dto.response.DepartmentResponse;

public interface DepartmentService {

    DepartmentResponse createDepartment(DepartmentRequest request);

    DepartmentResponse getDepartmentById(Long id);

    List<DepartmentResponse> getAllDepartments();

    List<DepartmentResponse> getDepartmentsByHospital(Long hospitalId);

    DepartmentResponse updateDepartment(
            Long id, DepartmentRequest request);

    void deleteDepartment(Long id);
}
