
package com.medcore.hms.modules.department.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.department.dto.response.DepartmentResponse;
import com.medcore.hms.modules.department.entity.Department;

@Component
public class DepartmentMapper {

    public DepartmentResponse toResponse(Department department) {

        DepartmentResponse response = new DepartmentResponse();

        response.setId(department.getId());
        response.setName(department.getName());
        response.setDescription(department.getDescription());

        response.setHospitalId(department.getHospital().getId());
        response.setHospitalName(department.getHospital().getName());

        response.setStatus(department.getStatus());
        response.setCreatedAt(department.getCreatedAt());
        response.setUpdatedAt(department.getUpdatedAt());

        return response;
    }
}
