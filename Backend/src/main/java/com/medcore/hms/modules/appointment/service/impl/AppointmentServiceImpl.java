
package com.medcore.hms.modules.appointment.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.appointment.dto.request.AppointmentRequest;
import com.medcore.hms.modules.appointment.dto.response.AppointmentResponse;
import com.medcore.hms.modules.appointment.entity.Appointment;
import com.medcore.hms.modules.appointment.enums.AppointmentStatus;
import com.medcore.hms.modules.appointment.mapper.AppointmentMapper;
import com.medcore.hms.modules.appointment.repository.AppointmentRepository;
import com.medcore.hms.modules.appointment.service.AppointmentService;
import com.medcore.hms.modules.audit.enums.AuditAction;
import com.medcore.hms.modules.audit.service.AuditLogger;
import com.medcore.hms.modules.doctor.entity.Doctor;
import com.medcore.hms.modules.doctor.repository.DoctorRepository;
import com.medcore.hms.modules.patient.entity.Patient;
import com.medcore.hms.modules.patient.repository.PatientRepository;
import com.medcore.hms.modules.notification.enums.NotificationType;
import com.medcore.hms.modules.notification.service.AdminNotificationService;

@Service
@Transactional
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentMapper appointmentMapper;
    private final AdminNotificationService adminNotificationService;
    private final AuditLogger auditLogger;

    public AppointmentServiceImpl(
            AppointmentRepository appointmentRepository,
            PatientRepository patientRepository,
            DoctorRepository doctorRepository,
            AppointmentMapper appointmentMapper,
            AdminNotificationService adminNotificationService,
            AuditLogger auditLogger) {

        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
        this.appointmentMapper = appointmentMapper;
        this.adminNotificationService = adminNotificationService;
        this.auditLogger = auditLogger;
    }

    // CREATE APPOINTMENT
    @Override
    public AppointmentResponse create(AppointmentRequest request) {

        validateRequest(request);

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));

        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new IllegalArgumentException("Doctor not found"));

        checkDoctorAvailability(request, null);

        Appointment appointment = appointmentMapper.toEntity(request);
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);

        Appointment savedAppointment = appointmentRepository.save(appointment);

        // AUTOMATIC ADMIN NOTIFICATION
        adminNotificationService.sendNotification(
                "New Appointment Booked",
                "A new appointment has been booked for patient "
                        + patient.getFirstName() + " "
                        + patient.getLastName()
                        + " with Dr. "
                        + doctor.getFirstName() + " "
                        + doctor.getLastName()
                        + " on " + savedAppointment.getAppointmentDate()
                        + " at " + savedAppointment.getAppointmentTime(),
                NotificationType.APPOINTMENT
        );

        // AUTOMATIC AUDIT LOG
        auditLogger.log(
                AuditAction.CREATE,
                "APPOINTMENT",
                savedAppointment.getId(),
                "SYSTEM",
                "Appointment created successfully for patient "
                        + patient.getFirstName() + " "
                        + patient.getLastName(),
                "127.0.0.1"
        );

        return appointmentMapper.toResponse(savedAppointment);
    }

    // GET APPOINTMENT BY ID
    @Override
    @Transactional(readOnly = true)
    public AppointmentResponse getById(Long id) {

        return appointmentMapper.toResponse(findAppointment(id));
    }

    // GET ALL APPOINTMENTS
    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getAll() {

        return appointmentRepository.findAll()
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    // GET APPOINTMENTS BY PATIENT
    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getByPatientId(Long patientId) {

        return appointmentRepository.findByPatientId(patientId)
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    // GET APPOINTMENTS BY DOCTOR
    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getByDoctorId(Long doctorId) {

        return appointmentRepository.findByDoctorId(doctorId)
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    // GET APPOINTMENTS BY DATE
    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getByDate(LocalDate date) {

        return appointmentRepository.findByAppointmentDate(date)
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    // GET APPOINTMENTS BY STATUS
    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getByStatus(AppointmentStatus status) {

        return appointmentRepository.findByStatus(status)
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    // UPDATE APPOINTMENT
    @Override
    public AppointmentResponse update(Long id, AppointmentRequest request) {

        validateRequest(request);

        Appointment appointment = findAppointment(id);

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));

        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new IllegalArgumentException("Doctor not found"));

        checkDoctorAvailability(request, id);

        AppointmentStatus oldStatus = appointment.getStatus();

        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setReason(request.getReason());
        appointment.setNotes(request.getNotes());

        if (request.getStatus() != null) {
            appointment.setStatus(request.getStatus());
        }

        Appointment updatedAppointment = appointmentRepository.save(appointment);

        // ADMIN NOTIFICATION
        adminNotificationService.sendNotification(
                "Appointment Updated",
                "Appointment #" + updatedAppointment.getId()
                        + " for patient "
                        + patient.getFirstName() + " "
                        + patient.getLastName()
                        + " has been updated.",
                NotificationType.APPOINTMENT
        );

        // AUTOMATIC AUDIT LOG
        auditLogger.log(
                AuditAction.UPDATE,
                "APPOINTMENT",
                updatedAppointment.getId(),
                "SYSTEM",
                "Appointment updated successfully",
                "127.0.0.1"
        );

        // STATUS CHANGE NOTIFICATION AND AUDIT
        if (request.getStatus() != null && request.getStatus() != oldStatus) {

            adminNotificationService.sendNotification(
                    "Appointment Status Changed",
                    "Appointment #" + updatedAppointment.getId()
                            + " status changed from "
                            + oldStatus + " to "
                            + updatedAppointment.getStatus()
                            + ". Patient: "
                            + patient.getFirstName() + " "
                            + patient.getLastName(),
                    NotificationType.APPOINTMENT
            );

            auditLogger.log(
                    AuditAction.UPDATE,
                    "APPOINTMENT",
                    updatedAppointment.getId(),
                    "SYSTEM",
                    "Appointment status changed from "
                            + oldStatus + " to "
                            + updatedAppointment.getStatus(),
                    "127.0.0.1"
            );
        }

        return appointmentMapper.toResponse(updatedAppointment);
    }

    // UPDATE APPOINTMENT STATUS
    @Override
    public AppointmentResponse updateStatus(Long id, AppointmentStatus status) {

        if (status == null) {
            throw new IllegalArgumentException("Appointment status is required");
        }

        Appointment appointment = findAppointment(id);

        AppointmentStatus oldStatus = appointment.getStatus();

        appointment.setStatus(status);

        Appointment updatedAppointment = appointmentRepository.save(appointment);

        if (oldStatus != status) {

            adminNotificationService.sendNotification(
                    "Appointment Status Changed",
                    "Appointment #" + updatedAppointment.getId()
                            + " status changed from "
                            + oldStatus + " to " + status
                            + ". Patient: "
                            + updatedAppointment.getPatient().getFirstName()
                            + " "
                            + updatedAppointment.getPatient().getLastName(),
                    NotificationType.APPOINTMENT
            );

            // AUTOMATIC AUDIT LOG
            auditLogger.log(
                    AuditAction.UPDATE,
                    "APPOINTMENT",
                    updatedAppointment.getId(),
                    "SYSTEM",
                    "Appointment status changed from "
                            + oldStatus + " to " + status,
                    "127.0.0.1"
            );
        }

        return appointmentMapper.toResponse(updatedAppointment);
    }

    // DELETE APPOINTMENT
    @Override
    public void delete(Long id) {

        Appointment appointment = findAppointment(id);
        appointmentRepository.delete(appointment);
    }

    // FIND APPOINTMENT
    private Appointment findAppointment(Long id) {

        return appointmentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Appointment not found with ID: " + id));
    }

    // VALIDATE REQUEST
    private void validateRequest(AppointmentRequest request) {

        if (request == null
                || request.getPatientId() == null
                || request.getDoctorId() == null
                || request.getAppointmentDate() == null
                || request.getAppointmentTime() == null) {

            throw new IllegalArgumentException(
                    "Patient, doctor, date and time are required");
        }

        if (request.getAppointmentDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "Appointment date cannot be in the past");
        }
    }

    // CHECK DOCTOR AVAILABILITY
    private void checkDoctorAvailability(
            AppointmentRequest request,
            Long currentAppointmentId) {

        boolean occupied = appointmentRepository
                .existsByDoctorIdAndAppointmentDateAndAppointmentTimeAndStatusNot(
                        request.getDoctorId(),
                        request.getAppointmentDate(),
                        request.getAppointmentTime(),
                        AppointmentStatus.CANCELLED
                );

        if (occupied) {

            boolean sameExistingAppointment =
                    currentAppointmentId != null
                    && appointmentRepository.findById(currentAppointmentId)
                            .map(existing ->
                                    existing.getDoctor().getId()
                                            .equals(request.getDoctorId())
                                    && existing.getAppointmentDate()
                                            .equals(request.getAppointmentDate())
                                    && existing.getAppointmentTime()
                                            .equals(request.getAppointmentTime()))
                            .orElse(false);

            if (!sameExistingAppointment) {
                throw new IllegalArgumentException(
                        "Doctor already has an appointment at this date and time");
            }
        }
    }
}
