
package com.medcore.hms.modules.doctor.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.audit.enums.AuditAction;
import com.medcore.hms.modules.audit.service.AuditLogger;
import com.medcore.hms.modules.department.entity.Department;
import com.medcore.hms.modules.department.repository.DepartmentRepository;
import com.medcore.hms.modules.doctor.dto.request.DoctorRequest;
import com.medcore.hms.modules.doctor.dto.response.DoctorResponse;
import com.medcore.hms.modules.doctor.entity.Doctor;
import com.medcore.hms.modules.doctor.enums.Specialization;
import com.medcore.hms.modules.doctor.mapper.DoctorMapper;
import com.medcore.hms.modules.doctor.repository.DoctorRepository;
import com.medcore.hms.modules.doctor.service.DoctorService;
import com.medcore.hms.modules.hospital.entity.Hospital;
import com.medcore.hms.modules.hospital.repository.HospitalRepository;
import com.medcore.hms.modules.notification.enums.NotificationType;
import com.medcore.hms.modules.notification.service.AdminNotificationService;

@Service
@Transactional
public class DoctorServiceImpl implements DoctorService {

    private final DoctorRepository doctorRepository;
    private final HospitalRepository hospitalRepository;
    private final DepartmentRepository departmentRepository;
    private final AdminNotificationService adminNotificationService;
    private final AuditLogger auditLogger;

    public DoctorServiceImpl(
            DoctorRepository doctorRepository,
            HospitalRepository hospitalRepository,
            DepartmentRepository departmentRepository,
            AdminNotificationService adminNotificationService,
            AuditLogger auditLogger) {

        this.doctorRepository = doctorRepository;
        this.hospitalRepository = hospitalRepository;
        this.departmentRepository = departmentRepository;
        this.adminNotificationService = adminNotificationService;
        this.auditLogger = auditLogger;
    }

    // CREATE DOCTOR
    @Override
    public DoctorResponse saveDoctor(DoctorRequest request) {

        if (doctorRepository.existsByDoctorCode(request.getDoctorCode())) {
            throw new IllegalArgumentException("Doctor code already exists");
        }

        if (doctorRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Doctor email already exists");
        }

        Doctor doctor = new Doctor();

        mapRequestToEntity(request, doctor);

        doctor.setIsActive(true);

        Doctor savedDoctor = doctorRepository.save(doctor);

        // AUTOMATIC ADMIN NOTIFICATION
        adminNotificationService.sendNotification(
                "New Doctor Added",
                "A new doctor has been added: "
                        + savedDoctor.getFirstName() + " "
                        + savedDoctor.getLastName()
                        + " (Doctor Code: "
                        + savedDoctor.getDoctorCode() + ")",
                NotificationType.DOCTOR
        );

        // DEBUG MESSAGE
        System.out.println(
                ">>> DOCTOR AUDIT LOGGER CALLED: "
                        + savedDoctor.getId()
        );

        // AUTOMATIC AUDIT LOG
        auditLogger.log(
                AuditAction.CREATE,
                "DOCTOR",
                savedDoctor.getId(),
                savedDoctor.getEmail(),
                "Doctor record created successfully",
                "127.0.0.1"
        );

        return DoctorMapper.toResponse(savedDoctor);
    }

    // GET ALL DOCTORS
    @Override
    @Transactional(readOnly = true)
    public List<DoctorResponse> getAllDoctors() {

        return doctorRepository.findAll()
                .stream()
                .map(DoctorMapper::toResponse)
                .toList();
    }

    // GET DOCTOR BY ID
    @Override
    @Transactional(readOnly = true)
    public DoctorResponse getDoctorById(Long id) {

        Doctor doctor = findDoctor(id);

        return DoctorMapper.toResponse(doctor);
    }

    // UPDATE DOCTOR
    @Override
    public DoctorResponse updateDoctor(Long id, DoctorRequest request) {

        Doctor doctor = findDoctor(id);

        doctorRepository.findByDoctorCode(request.getDoctorCode())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new IllegalArgumentException(
                            "Doctor code already exists");
                });

        doctorRepository.findByEmail(request.getEmail())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new IllegalArgumentException(
                            "Doctor email already exists");
                });

        mapRequestToEntity(request, doctor);

        Doctor updatedDoctor = doctorRepository.save(doctor);

        auditLogger.log(
                AuditAction.UPDATE,
                "DOCTOR",
                updatedDoctor.getId(),
                updatedDoctor.getEmail(),
                "Doctor record updated successfully",
                "127.0.0.1"
        );

        return DoctorMapper.toResponse(updatedDoctor);
    }

    // DELETE DOCTOR
    @Override
    public void deleteDoctor(Long id) {

        Doctor doctor = findDoctor(id);

        doctorRepository.delete(doctor);
    }

    // GET DOCTORS BY DEPARTMENT
    @Override
    @Transactional(readOnly = true)
    public List<DoctorResponse> getDoctorsByDepartment(Long departmentId) {

        return doctorRepository.findByDepartmentId(departmentId)
                .stream()
                .map(DoctorMapper::toResponse)
                .toList();
    }

    // GET DOCTORS BY HOSPITAL
    @Override
    @Transactional(readOnly = true)
    public List<DoctorResponse> getDoctorsByHospital(Long hospitalId) {

        return doctorRepository.findByHospitalId(hospitalId)
                .stream()
                .map(DoctorMapper::toResponse)
                .toList();
    }

    // GET DOCTORS BY SPECIALIZATION
    @Override
    @Transactional(readOnly = true)
    public List<DoctorResponse> getDoctorsBySpecialization(
            Specialization specialization) {

        return doctorRepository.findBySpecialization(specialization)
                .stream()
                .map(DoctorMapper::toResponse)
                .toList();
    }

    // FIND DOCTOR
    private Doctor findDoctor(Long id) {

        return doctorRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Doctor not found with ID: " + id));
    }

    // MAP REQUEST TO ENTITY
    private void mapRequestToEntity(
            DoctorRequest request,
            Doctor doctor) {

        Hospital hospital = hospitalRepository
                .findById(request.getHospitalId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Hospital not found with ID: "
                                + request.getHospitalId()));

        Department department = departmentRepository
                .findById(request.getDepartmentId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Department not found with ID: "
                                + request.getDepartmentId()));

        doctor.setDoctorCode(request.getDoctorCode());
        doctor.setFirstName(request.getFirstName());
        doctor.setLastName(request.getLastName());
        doctor.setEmail(request.getEmail());
        doctor.setPhoneNumber(request.getPhoneNumber());
        doctor.setGender(request.getGender());
        doctor.setQualification(request.getQualification());
        doctor.setSpecialization(request.getSpecialization());
        doctor.setYearsOfExperience(request.getYearsOfExperience());
        doctor.setConsultationFee(request.getConsultationFee());
        doctor.setHospital(hospital);
        doctor.setDepartment(department);
    }
}
