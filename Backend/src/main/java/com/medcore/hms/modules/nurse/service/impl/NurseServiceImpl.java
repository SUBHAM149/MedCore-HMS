
package com.medcore.hms.modules.nurse.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.audit.enums.AuditAction;
import com.medcore.hms.modules.audit.service.AuditLogger;
import com.medcore.hms.modules.nurse.dto.request.NurseRequest;
import com.medcore.hms.modules.nurse.dto.response.NurseResponse;
import com.medcore.hms.modules.nurse.entity.Nurse;
import com.medcore.hms.modules.nurse.mapper.NurseMapper;
import com.medcore.hms.modules.nurse.repository.NurseRepository;
import com.medcore.hms.modules.nurse.service.NurseService;
import com.medcore.hms.modules.user.entity.User;
import com.medcore.hms.modules.user.repository.UserRepository;
import com.medcore.hms.modules.notification.enums.NotificationType;
import com.medcore.hms.modules.notification.service.AdminNotificationService;

@Service
@Transactional
public class NurseServiceImpl implements NurseService {

    private final NurseRepository nurseRepository;
    private final UserRepository userRepository;
    private final NurseMapper nurseMapper;
    private final AdminNotificationService adminNotificationService;
    private final AuditLogger auditLogger;

    public NurseServiceImpl(
            NurseRepository nurseRepository,
            UserRepository userRepository,
            NurseMapper nurseMapper,
            AdminNotificationService adminNotificationService,
            AuditLogger auditLogger) {

        this.nurseRepository = nurseRepository;
        this.userRepository = userRepository;
        this.nurseMapper = nurseMapper;
        this.adminNotificationService = adminNotificationService;
        this.auditLogger = auditLogger;
    }

    // CREATE NURSE
    @Override
    public NurseResponse createNurse(NurseRequest request) {

        if (nurseRepository.existsByNurseCode(request.getNurseCode())) {
            throw new IllegalArgumentException("Nurse code already exists");
        }

        if (nurseRepository.existsByUserId(request.getUserId())) {
            throw new IllegalArgumentException(
                    "User is already registered as a nurse");
        }

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Nurse nurse = nurseMapper.toEntity(request, user);

        Nurse savedNurse = nurseRepository.save(nurse);

        // AUTOMATIC ADMIN NOTIFICATION
        adminNotificationService.sendNotification(
                "New Nurse Added",
                "A new nurse has been registered: "
                        + user.getFirstName() + " "
                        + user.getLastName()
                        + " (Nurse Code: "
                        + savedNurse.getNurseCode() + ")",
                NotificationType.NURSE
        );

        // AUTOMATIC AUDIT LOG
        auditLogger.log(
                AuditAction.CREATE,
                "NURSE",
                savedNurse.getId(),
                user.getEmail(),
                "Nurse record created successfully",
                "127.0.0.1"
        );

        return nurseMapper.toResponse(savedNurse);
    }

    // GET NURSE BY ID
    @Override
    @Transactional(readOnly = true)
    public NurseResponse getNurseById(Long id) {

        Nurse nurse = nurseRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Nurse not found"));

        return nurseMapper.toResponse(nurse);
    }

    // GET NURSE BY CODE
    @Override
    @Transactional(readOnly = true)
    public NurseResponse getNurseByCode(String nurseCode) {

        Nurse nurse = nurseRepository.findByNurseCode(nurseCode)
                .orElseThrow(() -> new IllegalArgumentException("Nurse not found"));

        return nurseMapper.toResponse(nurse);
    }

    // GET NURSE BY USER ID
    @Override
    @Transactional(readOnly = true)
    public NurseResponse getNurseByUserId(Long userId) {

        Nurse nurse = nurseRepository.findByUserId(userId)
                .orElseThrow(() -> new IllegalArgumentException("Nurse not found"));

        return nurseMapper.toResponse(nurse);
    }

    // GET ALL NURSES
    @Override
    @Transactional(readOnly = true)
    public List<NurseResponse> getAllNurses() {

        return nurseRepository.findAll()
                .stream()
                .map(nurseMapper::toResponse)
                .toList();
    }

    // UPDATE NURSE
    @Override
    public NurseResponse updateNurse(Long id, NurseRequest request) {

        Nurse nurse = nurseRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Nurse not found"));

        if (request.getNurseCode() != null
                && !request.getNurseCode().equals(nurse.getNurseCode())
                && nurseRepository.existsByNurseCode(request.getNurseCode())) {

            throw new IllegalArgumentException("Nurse code already exists");
        }

        if (request.getUserId() != null
                && !request.getUserId().equals(nurse.getUser().getId())) {

            if (nurseRepository.existsByUserId(request.getUserId())) {
                throw new IllegalArgumentException(
                        "User is already registered as a nurse");
            }

            User user = userRepository.findById(request.getUserId())
                    .orElseThrow(() -> new IllegalArgumentException("User not found"));

            nurse.setUser(user);
        }

        if (request.getNurseCode() != null) {
            nurse.setNurseCode(request.getNurseCode());
        }

        nurse.setQualification(request.getQualification());
        nurse.setSpecialization(request.getSpecialization());
        nurse.setExperienceYears(request.getExperienceYears());
        nurse.setJoiningDate(request.getJoiningDate());
        nurse.setShift(request.getShift());
        nurse.setDepartmentName(request.getDepartmentName());

        Nurse updatedNurse = nurseRepository.save(nurse);

        // AUTOMATIC AUDIT LOG
        auditLogger.log(
                AuditAction.UPDATE,
                "NURSE",
                updatedNurse.getId(),
                updatedNurse.getUser().getEmail(),
                "Nurse record updated successfully",
                "127.0.0.1"
        );

        return nurseMapper.toResponse(updatedNurse);
    }

    // DELETE NURSE
    @Override
    public void deleteNurse(Long id) {

        Nurse nurse = nurseRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Nurse not found"));

        nurseRepository.delete(nurse);
    }
}
