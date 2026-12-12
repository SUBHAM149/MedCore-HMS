
package com.medcore.hms.modules.patient.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.audit.enums.AuditAction;
import com.medcore.hms.modules.audit.service.AuditLogger;
import com.medcore.hms.modules.patient.dto.request.PatientRequest;
import com.medcore.hms.modules.patient.dto.response.PatientResponse;
import com.medcore.hms.modules.patient.entity.Patient;
import com.medcore.hms.modules.patient.mapper.PatientMapper;
import com.medcore.hms.modules.patient.repository.PatientRepository;
import com.medcore.hms.modules.patient.service.PatientService;
import com.medcore.hms.modules.user.entity.User;
import com.medcore.hms.modules.user.repository.UserRepository;
import com.medcore.hms.modules.notification.enums.NotificationType;
import com.medcore.hms.modules.notification.service.AdminNotificationService;

@Service
@Transactional
public class PatientServiceImpl implements PatientService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;
    private final PatientMapper patientMapper;
    private final AdminNotificationService adminNotificationService;
    private final AuditLogger auditLogger;

    public PatientServiceImpl(
            PatientRepository patientRepository,
            UserRepository userRepository,
            PatientMapper patientMapper,
            AdminNotificationService adminNotificationService,
            AuditLogger auditLogger) {

        this.patientRepository = patientRepository;
        this.userRepository = userRepository;
        this.patientMapper = patientMapper;
        this.adminNotificationService = adminNotificationService;
        this.auditLogger = auditLogger;
    }

    // CREATE PATIENT
    @Override
    public PatientResponse createPatient(PatientRequest request) {

        if (patientRepository.existsByPatientCode(request.getPatientCode())) {
            throw new IllegalArgumentException("Patient code already exists");
        }

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Patient patient = patientMapper.toEntity(request, user);

        Patient savedPatient = patientRepository.save(patient);

        // AUTOMATIC ADMIN NOTIFICATION
        adminNotificationService.sendNotification(
                "New Patient Registered",
                "A new patient has been registered: "
                        + savedPatient.getFirstName() + " "
                        + savedPatient.getLastName()
                        + " (Patient Code: "
                        + savedPatient.getPatientCode() + ")",
                NotificationType.PATIENT);

        // AUTOMATIC AUDIT LOG
        auditLogger.log(
                AuditAction.CREATE,
                "PATIENT",
                savedPatient.getId(),
                user.getEmail(),
                "Patient record created successfully",
                "127.0.0.1");

        return patientMapper.toResponse(savedPatient);
    }

    // GET PATIENT BY ID
    @Override
    @Transactional(readOnly = true)
    public PatientResponse getPatientById(Long id) {

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));

        return patientMapper.toResponse(patient);
    }

    // GET PATIENT BY CODE
    @Override
    @Transactional(readOnly = true)
    public PatientResponse getPatientByCode(String patientCode) {

        Patient patient = patientRepository.findByPatientCode(patientCode)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));

        return patientMapper.toResponse(patient);
    }

    // GET FIRST PATIENT BY USER ID
    @Override
    @Transactional(readOnly = true)
    public PatientResponse getPatientByUserId(Long userId) {

        Patient patient = patientRepository.findFirstByUserIdOrderByIdAsc(userId)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));

        return patientMapper.toResponse(patient);
    }

    // GET ALL PATIENTS BY USER ID
    @Override
    @Transactional(readOnly = true)
    public List<PatientResponse> getPatientsByUserId(Long userId) {

        return patientRepository.findAllByUserId(userId)
                .stream()
                .map(patientMapper::toResponse)
                .toList();
    }

    // GET ALL PATIENTS
    @Override
    @Transactional(readOnly = true)
    public List<PatientResponse> getAllPatients() {

        return patientRepository.findAll()
                .stream()
                .map(patientMapper::toResponse)
                .toList();
    }

    // UPDATE PATIENT
    @Override
    public PatientResponse updatePatient(Long id, PatientRequest request) {

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));

        if (request.getPatientCode() != null
                && !request.getPatientCode().equals(patient.getPatientCode())
                && patientRepository.existsByPatientCode(request.getPatientCode())) {

            throw new IllegalArgumentException("Patient code already exists");
        }

        if (request.getUserId() != null
                && !request.getUserId().equals(patient.getUser().getId())) {

            User user = userRepository.findById(request.getUserId())
                    .orElseThrow(() -> new IllegalArgumentException("User not found"));

            patient.setUser(user);
        }

        if (request.getPatientCode() != null) {
            patient.setPatientCode(request.getPatientCode());
        }

        patient.setFirstName(request.getFirstName());
        patient.setLastName(request.getLastName());
        patient.setEmail(request.getEmail());
        patient.setPhoneNumber(request.getPhoneNumber());
        patient.setDateOfBirth(request.getDateOfBirth());
        patient.setGender(request.getGender());
        patient.setBloodGroup(request.getBloodGroup());
        patient.setAddress(request.getAddress());
        patient.setEmergencyContact(request.getEmergencyContact());
        patient.setEmergencyContactName(request.getEmergencyContactName());
        patient.setAllergies(request.getAllergies());
        patient.setMedicalHistory(request.getMedicalHistory());

        Patient updatedPatient = patientRepository.save(patient);

        // AUTOMATIC AUDIT LOG
        auditLogger.log(
                AuditAction.UPDATE,
                "PATIENT",
                updatedPatient.getId(),
                updatedPatient.getUser().getEmail(),
                "Patient record updated successfully",
                "127.0.0.1");

        return patientMapper.toResponse(updatedPatient);
    }

    // DELETE PATIENT
    @Override
    public void deletePatient(Long id) {

        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));

        patientRepository.delete(patient);
    }
}
