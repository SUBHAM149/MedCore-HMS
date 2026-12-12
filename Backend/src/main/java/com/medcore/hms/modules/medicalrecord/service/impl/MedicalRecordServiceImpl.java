
package com.medcore.hms.modules.medicalrecord.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.appointment.entity.Appointment;
import com.medcore.hms.modules.appointment.repository.AppointmentRepository;
import com.medcore.hms.modules.doctor.entity.Doctor;
import com.medcore.hms.modules.doctor.repository.DoctorRepository;
import com.medcore.hms.modules.medicalrecord.dto.request.MedicalRecordRequest;
import com.medcore.hms.modules.medicalrecord.dto.response.MedicalRecordResponse;
import com.medcore.hms.modules.medicalrecord.entity.MedicalRecord;
import com.medcore.hms.modules.medicalrecord.enums.RecordStatus;
import com.medcore.hms.modules.medicalrecord.mapper.MedicalRecordMapper;
import com.medcore.hms.modules.medicalrecord.repository.MedicalRecordRepository;
import com.medcore.hms.modules.medicalrecord.service.MedicalRecordService;
import com.medcore.hms.modules.patient.entity.Patient;
import com.medcore.hms.modules.patient.repository.PatientRepository;

@Service
@Transactional
public class MedicalRecordServiceImpl implements MedicalRecordService {

    private final MedicalRecordRepository medicalRecordRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentRepository appointmentRepository;
    private final MedicalRecordMapper medicalRecordMapper;

    public MedicalRecordServiceImpl(
            MedicalRecordRepository medicalRecordRepository,
            PatientRepository patientRepository,
            DoctorRepository doctorRepository,
            AppointmentRepository appointmentRepository,
            MedicalRecordMapper medicalRecordMapper) {

        this.medicalRecordRepository = medicalRecordRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
        this.appointmentRepository = appointmentRepository;
        this.medicalRecordMapper = medicalRecordMapper;
    }

    @Override
    public MedicalRecordResponse create(MedicalRecordRequest request) {

        validateRequest(request);

        if (medicalRecordRepository.existsByRecordNumber(
                request.getRecordNumber())) {
            throw new IllegalArgumentException(
                    "Medical record number already exists");
        }

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Patient not found"));

        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Doctor not found"));

        Appointment appointment =
                findAppointmentIfProvided(request.getAppointmentId());

        validateAppointment(appointment, patient, doctor);

        MedicalRecord record = medicalRecordMapper.toEntity(request);
        record.setPatient(patient);
        record.setDoctor(doctor);
        record.setAppointment(appointment);

        return medicalRecordMapper.toResponse(
                medicalRecordRepository.save(record));
    }

    @Override
    @Transactional(readOnly = true)
    public MedicalRecordResponse getById(Long id) {

        return medicalRecordMapper.toResponse(findRecord(id));
    }

    @Override
    @Transactional(readOnly = true)
    public MedicalRecordResponse getByRecordNumber(String recordNumber) {

        MedicalRecord record = medicalRecordRepository
                .findByRecordNumber(recordNumber)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Medical record not found"));

        return medicalRecordMapper.toResponse(record);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalRecordResponse> getAll() {

        return medicalRecordRepository.findAllByOrderByRecordDateDesc()
                .stream()
                .map(medicalRecordMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalRecordResponse> getByPatientId(Long patientId) {

        return medicalRecordRepository.findByPatientId(patientId)
                .stream()
                .map(medicalRecordMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalRecordResponse> getByDoctorId(Long doctorId) {

        return medicalRecordRepository.findByDoctorId(doctorId)
                .stream()
                .map(medicalRecordMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalRecordResponse> getByStatus(RecordStatus status) {

        return medicalRecordRepository.findByStatus(status)
                .stream()
                .map(medicalRecordMapper::toResponse)
                .toList();
    }

    @Override
    public MedicalRecordResponse update(
            Long id,
            MedicalRecordRequest request) {

        validateRequest(request);

        MedicalRecord record = findRecord(id);

        if (!record.getRecordNumber().equals(request.getRecordNumber())
                && medicalRecordRepository.existsByRecordNumber(
                        request.getRecordNumber())) {
            throw new IllegalArgumentException(
                    "Medical record number already exists");
        }

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Patient not found"));

        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new IllegalArgumentException(
                        "Doctor not found"));

        Appointment appointment =
                findAppointmentIfProvided(request.getAppointmentId());

        validateAppointment(appointment, patient, doctor);

        record.setPatient(patient);
        record.setDoctor(doctor);
        record.setAppointment(appointment);
        record.setRecordNumber(request.getRecordNumber());
        record.setRecordDate(request.getRecordDate());
        record.setSymptoms(request.getSymptoms());
        record.setDiagnosis(request.getDiagnosis());
        record.setTreatmentPlan(request.getTreatmentPlan());
        record.setExaminationNotes(request.getExaminationNotes());
        record.setFollowUpDate(request.getFollowUpDate());

        if (request.getStatus() != null) {
            record.setStatus(request.getStatus());
        }

        return medicalRecordMapper.toResponse(
                medicalRecordRepository.save(record));
    }

    @Override
    public void delete(Long id) {

        MedicalRecord record = findRecord(id);
        medicalRecordRepository.delete(record);
    }

    private MedicalRecord findRecord(Long id) {

        return medicalRecordRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Medical record not found with ID: " + id));
    }

    private Appointment findAppointmentIfProvided(Long appointmentId) {

        if (appointmentId == null) {
            return null;
        }

        return appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Appointment not found"));
    }

    private void validateAppointment(
            Appointment appointment,
            Patient patient,
            Doctor doctor) {

        if (appointment != null) {

            if (!appointment.getPatient().getId().equals(patient.getId())) {
                throw new IllegalArgumentException(
                        "Appointment does not belong to this patient");
            }

            if (!appointment.getDoctor().getId().equals(doctor.getId())) {
                throw new IllegalArgumentException(
                        "Appointment does not belong to this doctor");
            }
        }
    }

    private void validateRequest(MedicalRecordRequest request) {

        if (request == null) {
            throw new IllegalArgumentException(
                    "Medical record request is required");
        }

        if (request.getPatientId() == null
                || request.getDoctorId() == null) {
            throw new IllegalArgumentException(
                    "Patient ID and Doctor ID are required");
        }

        if (request.getRecordNumber() == null
                || request.getRecordNumber().isBlank()) {
            throw new IllegalArgumentException(
                    "Record number is required");
        }

        if (request.getRecordDate() == null) {
            throw new IllegalArgumentException(
                    "Record date is required");
        }

        if (request.getRecordDate().isAfter(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "Record date cannot be in the future");
        }

        if (request.getFollowUpDate() != null
                && request.getFollowUpDate().isBefore(
                        request.getRecordDate())) {
            throw new IllegalArgumentException(
                    "Follow-up date cannot be before record date");
        }
    }
}
