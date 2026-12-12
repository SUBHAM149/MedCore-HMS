
package com.medcore.hms.modules.department.service.impl;

import java.util.List;
import java.util.Locale;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.exception.DuplicateResourceException;
import com.medcore.hms.exception.ResourceNotFoundException;
import com.medcore.hms.modules.department.dto.request.DepartmentRequest;
import com.medcore.hms.modules.department.dto.response.DepartmentResponse;
import com.medcore.hms.modules.department.entity.Department;
import com.medcore.hms.modules.department.mapper.DepartmentMapper;
import com.medcore.hms.modules.department.repository.DepartmentRepository;
import com.medcore.hms.modules.department.service.DepartmentService;
import com.medcore.hms.modules.hospital.entity.Hospital;
import com.medcore.hms.modules.hospital.repository.HospitalRepository;

@Service
@Transactional
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final HospitalRepository hospitalRepository;
    private final DepartmentMapper departmentMapper;

    public DepartmentServiceImpl(
            DepartmentRepository departmentRepository,
            HospitalRepository hospitalRepository,
            DepartmentMapper departmentMapper) {

        this.departmentRepository = departmentRepository;
        this.hospitalRepository = hospitalRepository;
        this.departmentMapper = departmentMapper;
    }

    @Override
    public DepartmentResponse createDepartment(DepartmentRequest request) {

        Hospital hospital = findActiveHospital(request.getHospitalId());

        String name = request.getName().trim();

        if (departmentRepository
                .existsByNameIgnoreCaseAndHospital_Id(
                        name, hospital.getId())) {

            throw new DuplicateResourceException(
                    "Department already exists in this hospital: " + name);
        }

        Department department = new Department();

        department.setName(name);
        department.setDescription(request.getDescription());
        department.setHospital(hospital);
        department.setStatus(Status.ACTIVE);

        Department savedDepartment = departmentRepository.save(department);

        return departmentMapper.toResponse(savedDepartment);
    }

    @Override
    @Transactional(readOnly = true)
    public DepartmentResponse getDepartmentById(Long id) {

        Department department = findDepartmentById(id);

        return departmentMapper.toResponse(department);
    }

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentResponse> getAllDepartments() {

        return departmentRepository.findAll()
                .stream()
                .map(departmentMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentResponse> getDepartmentsByHospital(
            Long hospitalId) {

        findHospitalById(hospitalId);

        return departmentRepository.findByHospital_Id(hospitalId)
                .stream()
                .map(departmentMapper::toResponse)
                .toList();
    }

    @Override
    public DepartmentResponse updateDepartment(
            Long id, DepartmentRequest request) {

        Department department = findDepartmentById(id);

        Hospital hospital = findActiveHospital(request.getHospitalId());

        String name = request.getName().trim();

        if (departmentRepository
                .existsByNameIgnoreCaseAndHospital_IdAndIdNot(
                        name, hospital.getId(), id)) {

            throw new DuplicateResourceException(
                    "Department already exists in this hospital: " + name);
        }

        department.setName(name);
        department.setDescription(request.getDescription());
        department.setHospital(hospital);

        Department updatedDepartment = departmentRepository.save(department);

        return departmentMapper.toResponse(updatedDepartment);
    }

    @Override
    public void deleteDepartment(Long id) {

        Department department = findDepartmentById(id);

        department.setStatus(Status.INACTIVE);

        departmentRepository.save(department);
    }

    private Department findDepartmentById(Long id) {

        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Department not found with ID: " + id));
    }

    private Hospital findHospitalById(Long hospitalId) {

        return hospitalRepository.findById(hospitalId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Hospital not found with ID: " + hospitalId));
    }

    private Hospital findActiveHospital(Long hospitalId) {

        Hospital hospital = findHospitalById(hospitalId);

        if (hospital.getStatus() != Status.ACTIVE) {
            throw new IllegalArgumentException(
                    "Cannot assign a department to an inactive hospital");
        }

        return hospital;
    }
}
