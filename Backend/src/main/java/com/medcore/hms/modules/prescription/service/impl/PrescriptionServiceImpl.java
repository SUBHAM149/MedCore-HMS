
package com.medcore.hms.modules.prescription.service.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.medcore.hms.common.enums.Status;
import com.medcore.hms.modules.audit.enums.AuditAction;
import com.medcore.hms.modules.audit.service.AuditLogger;
import com.medcore.hms.modules.doctor.entity.Doctor;
import com.medcore.hms.modules.doctor.repository.DoctorRepository;
import com.medcore.hms.modules.patient.entity.Patient;
import com.medcore.hms.modules.patient.repository.PatientRepository;
import com.medcore.hms.modules.prescription.dto.PrescriptionRequest;
import com.medcore.hms.modules.prescription.entity.Prescription;
import com.medcore.hms.modules.prescription.repository.PrescriptionRepository;
import com.medcore.hms.modules.prescription.service.PrescriptionService;

@Service
@Transactional
public class PrescriptionServiceImpl implements PrescriptionService {

    private final PrescriptionRepository prescriptionRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final AuditLogger auditLogger;

    public PrescriptionServiceImpl(
            PrescriptionRepository prescriptionRepository,
            PatientRepository patientRepository,
            DoctorRepository doctorRepository,
            AuditLogger auditLogger) {

        this.prescriptionRepository = prescriptionRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
        this.auditLogger = auditLogger;
    }

    // CREATE PRESCRIPTION
    @Override
    public Prescription createPrescription(PrescriptionRequest request) {

        validateRequest(request);

        Prescription prescription = new Prescription();

        setPrescriptionDetails(prescription, request);

        Prescription savedPrescription =
                prescriptionRepository.save(prescription);

        auditLogger.log(
                AuditAction.CREATE,
                "PRESCRIPTION",
                savedPrescription.getId(),
                "SYSTEM",
                "Prescription created for patient ID: "
                        + savedPrescription.getPatient().getId(),
                "127.0.0.1"
        );

        return savedPrescription;
    }

    // GET PRESCRIPTION BY ID
    @Override
    @Transactional(readOnly = true)
    public Prescription getPrescriptionById(Long id) {
        return findPrescription(id);
    }

    // GET ALL PRESCRIPTIONS
    @Override
    @Transactional(readOnly = true)
    public List<Prescription> getAllPrescriptions() {
        return prescriptionRepository.findAll();
    }

    // GET PRESCRIPTIONS BY PATIENT
    @Override
    @Transactional(readOnly = true)
    public List<Prescription> getPrescriptionsByPatient(Long patientId) {
        return prescriptionRepository.findByPatient_Id(patientId);
    }

    // GET PRESCRIPTIONS BY DOCTOR
    @Override
    @Transactional(readOnly = true)
    public List<Prescription> getPrescriptionsByDoctor(Long doctorId) {
        return prescriptionRepository.findByDoctor_Id(doctorId);
    }

    // UPDATE PRESCRIPTION
    @Override
    public Prescription updatePrescription(
            Long id, PrescriptionRequest request) {

        validateRequest(request);

        Prescription prescription = findPrescription(id);

        setPrescriptionDetails(prescription, request);

        Prescription updatedPrescription =
                prescriptionRepository.save(prescription);

        auditLogger.log(
                AuditAction.UPDATE,
                "PRESCRIPTION",
                updatedPrescription.getId(),
                "SYSTEM",
                "Prescription updated for patient ID: "
                        + updatedPrescription.getPatient().getId(),
                "127.0.0.1"
        );

        return updatedPrescription;
    }

    // DELETE PRESCRIPTION
    @Override
    public void deletePrescription(Long id) {

        Prescription prescription = findPrescription(id);

        prescriptionRepository.delete(prescription);
    }

    private Prescription findPrescription(Long id) {

        return prescriptionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Prescription not found with ID: " + id));
    }

    private void validateRequest(PrescriptionRequest request) {

        if (request == null
                || request.getPatientId() == null
                || request.getDoctorId() == null
                || request.getMedicines() == null
                || request.getMedicines().trim().isEmpty()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Patient, doctor and medicines are required");
        }

        if (request.getFollowUpDate() != null
                && request.getPrescriptionDate() != null
                && request.getFollowUpDate()
                        .isBefore(request.getPrescriptionDate())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Follow-up date cannot be before prescription date");
        }
    }

    private void setPrescriptionDetails(
            Prescription prescription,
            PrescriptionRequest request) {

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Patient not found"));

        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Doctor not found"));

        prescription.setPatient(patient);
        prescription.setDoctor(doctor);

        prescription.setPrescriptionDate(
                request.getPrescriptionDate() != null
                        ? request.getPrescriptionDate()
                        : LocalDate.now());

        prescription.setDiagnosis(request.getDiagnosis());
        prescription.setMedicines(request.getMedicines());
        prescription.setInstructions(request.getInstructions());
        prescription.setFollowUpDate(request.getFollowUpDate());

        prescription.setStatus(
                request.getStatus() != null
                        ? request.getStatus()
                        : Status.ACTIVE);
    }
}
