
package com.medcore.hms.modules.billing.service.impl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.appointment.entity.Appointment;
import com.medcore.hms.modules.appointment.repository.AppointmentRepository;
import com.medcore.hms.modules.audit.enums.AuditAction;
import com.medcore.hms.modules.audit.service.AuditLogger;
import com.medcore.hms.modules.billing.dto.request.BillingRequest;
import com.medcore.hms.modules.billing.dto.response.BillingResponse;
import com.medcore.hms.modules.billing.entity.Billing;
import com.medcore.hms.modules.billing.enums.BillingStatus;
import com.medcore.hms.modules.billing.mapper.BillingMapper;
import com.medcore.hms.modules.billing.repository.BillingRepository;
import com.medcore.hms.modules.billing.service.BillingService;
import com.medcore.hms.modules.patient.entity.Patient;
import com.medcore.hms.modules.patient.repository.PatientRepository;

@Service
@Transactional
public class BillingServiceImpl implements BillingService {

    private final BillingRepository billingRepository;
    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;
    private final BillingMapper billingMapper;
    private final AuditLogger auditLogger;

    public BillingServiceImpl(
            BillingRepository billingRepository,
            PatientRepository patientRepository,
            AppointmentRepository appointmentRepository,
            BillingMapper billingMapper,
            AuditLogger auditLogger) {

        this.billingRepository = billingRepository;
        this.patientRepository = patientRepository;
        this.appointmentRepository = appointmentRepository;
        this.billingMapper = billingMapper;
        this.auditLogger = auditLogger;
    }

    // CREATE BILLING
    @Override
    public BillingResponse create(BillingRequest request) {

        validateRequest(request);

        if (billingRepository.existsByInvoiceNumber(request.getInvoiceNumber())) {
            throw new IllegalArgumentException("Invoice number already exists");
        }

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));

        Appointment appointment = findAppointmentIfProvided(request.getAppointmentId());

        if (appointment != null
                && !appointment.getPatient().getId().equals(patient.getId())) {
            throw new IllegalArgumentException(
                    "Appointment does not belong to the selected patient");
        }

        Billing billing = billingMapper.toEntity(request);
        billing.setPatient(patient);
        billing.setAppointment(appointment);

        calculateAmounts(billing);
        updateBillingStatus(billing);

        Billing savedBilling = billingRepository.save(billing);

        // AUTOMATIC AUDIT LOG
        auditLogger.log(
                AuditAction.CREATE,
                "BILLING",
                savedBilling.getId(),
                "SYSTEM",
                "Invoice created successfully: " + savedBilling.getInvoiceNumber(),
                "127.0.0.1"
        );

        return billingMapper.toResponse(savedBilling);
    }

    // GET BILLING BY ID
    @Override
    @Transactional(readOnly = true)
    public BillingResponse getById(Long id) {
        return billingMapper.toResponse(findBilling(id));
    }

    // GET BILLING BY INVOICE NUMBER
    @Override
    @Transactional(readOnly = true)
    public BillingResponse getByInvoiceNumber(String invoiceNumber) {

        Billing billing = billingRepository.findByInvoiceNumber(invoiceNumber)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Invoice not found: " + invoiceNumber));

        return billingMapper.toResponse(billing);
    }

    // GET ALL BILLING
    @Override
    @Transactional(readOnly = true)
    public List<BillingResponse> getAll() {

        return billingRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(billingMapper::toResponse)
                .toList();
    }

    // GET BILLING BY PATIENT
    @Override
    @Transactional(readOnly = true)
    public List<BillingResponse> getByPatientId(Long patientId) {

        return billingRepository.findByPatientId(patientId)
                .stream()
                .map(billingMapper::toResponse)
                .toList();
    }

    // GET BILLING BY STATUS
    @Override
    @Transactional(readOnly = true)
    public List<BillingResponse> getByStatus(BillingStatus status) {

        return billingRepository.findByStatus(status)
                .stream()
                .map(billingMapper::toResponse)
                .toList();
    }

    // UPDATE BILLING
    @Override
    public BillingResponse update(Long id, BillingRequest request) {

        validateRequest(request);

        Billing billing = findBilling(id);

        if (!billing.getInvoiceNumber().equals(request.getInvoiceNumber())
                && billingRepository.existsByInvoiceNumber(request.getInvoiceNumber())) {
            throw new IllegalArgumentException("Invoice number already exists");
        }

        Patient patient = patientRepository.findById(request.getPatientId())
                .orElseThrow(() -> new IllegalArgumentException("Patient not found"));

        Appointment appointment = findAppointmentIfProvided(request.getAppointmentId());

        if (appointment != null
                && !appointment.getPatient().getId().equals(patient.getId())) {
            throw new IllegalArgumentException(
                    "Appointment does not belong to the selected patient");
        }

        billing.setInvoiceNumber(request.getInvoiceNumber());
        billing.setPatient(patient);
        billing.setAppointment(appointment);
        billing.setIssueDate(request.getIssueDate());
        billing.setDueDate(request.getDueDate());
        billing.setConsultationFee(request.getConsultationFee());
        billing.setAdditionalCharges(request.getAdditionalCharges());
        billing.setDiscountAmount(request.getDiscountAmount());
        billing.setTaxAmount(request.getTaxAmount());
        billing.setDescription(request.getDescription());

        calculateAmounts(billing);
        updateBillingStatus(billing);

        Billing updatedBilling = billingRepository.save(billing);

        // AUTOMATIC AUDIT LOG
        auditLogger.log(
                AuditAction.UPDATE,
                "BILLING",
                updatedBilling.getId(),
                "SYSTEM",
                "Invoice updated successfully: " + updatedBilling.getInvoiceNumber(),
                "127.0.0.1"
        );

        return billingMapper.toResponse(updatedBilling);
    }

    // RECORD PAYMENT
    @Override
    public BillingResponse recordPayment(Long id, BigDecimal amount) {

        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException(
                    "Payment amount must be greater than zero");
        }

        Billing billing = findBilling(id);

        if (billing.getStatus() == BillingStatus.CANCELLED) {
            throw new IllegalArgumentException(
                    "Payment cannot be recorded for a cancelled invoice");
        }

        if (amount.compareTo(billing.getBalanceAmount()) > 0) {
            throw new IllegalArgumentException(
                    "Payment amount cannot exceed the outstanding balance");
        }

        billing.setPaidAmount(billing.getPaidAmount().add(amount));

        calculateBalance(billing);
        updateBillingStatus(billing);

        Billing updatedBilling = billingRepository.save(billing);

        // AUTOMATIC PAYMENT AUDIT LOG
        auditLogger.log(
                AuditAction.UPDATE,
                "PAYMENT",
                updatedBilling.getId(),
                "SYSTEM",
                "Payment of " + amount
                        + " recorded for invoice "
                        + updatedBilling.getInvoiceNumber(),
                "127.0.0.1"
        );

        return billingMapper.toResponse(updatedBilling);
    }

    // DELETE BILLING
    @Override
    public void delete(Long id) {

        Billing billing = findBilling(id);

        if (billing.getPaidAmount().compareTo(BigDecimal.ZERO) > 0) {
            throw new IllegalArgumentException(
                    "Cannot delete an invoice with recorded payments");
        }

        billingRepository.delete(billing);
    }

    private Billing findBilling(Long id) {

        return billingRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Billing record not found with ID: " + id));
    }

    private Appointment findAppointmentIfProvided(Long appointmentId) {

        if (appointmentId == null) {
            return null;
        }

        return appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Appointment not found"));
    }

    private void validateRequest(BillingRequest request) {

        if (request == null) {
            throw new IllegalArgumentException("Billing request is required");
        }

        if (request.getInvoiceNumber() == null
                || request.getInvoiceNumber().isBlank()) {
            throw new IllegalArgumentException("Invoice number is required");
        }

        if (request.getPatientId() == null) {
            throw new IllegalArgumentException("Patient ID is required");
        }

        if (request.getIssueDate() == null) {
            throw new IllegalArgumentException("Issue date is required");
        }

        if (request.getDueDate() != null
                && request.getDueDate().isBefore(request.getIssueDate())) {
            throw new IllegalArgumentException(
                    "Due date cannot be before issue date");
        }

        validateAmount(request.getConsultationFee(), "Consultation fee");
        validateAmount(request.getAdditionalCharges(), "Additional charges");
        validateAmount(request.getDiscountAmount(), "Discount amount");
        validateAmount(request.getTaxAmount(), "Tax amount");

        BigDecimal subtotal = request.getConsultationFee()
                .add(request.getAdditionalCharges());

        if (request.getDiscountAmount().compareTo(subtotal) > 0) {
            throw new IllegalArgumentException(
                    "Discount cannot exceed the subtotal");
        }
    }

    private void validateAmount(BigDecimal amount, String fieldName) {

        if (amount == null || amount.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException(
                    fieldName + " must be zero or greater");
        }
    }

    private void calculateAmounts(Billing billing) {

        BigDecimal subtotal = billing.getConsultationFee()
                .add(billing.getAdditionalCharges());

        BigDecimal total = subtotal
                .subtract(billing.getDiscountAmount())
                .add(billing.getTaxAmount())
                .setScale(2, RoundingMode.HALF_UP);

        if (total.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Invoice total cannot be negative");
        }

        billing.setTotalAmount(total);
        calculateBalance(billing);
    }

    private void calculateBalance(Billing billing) {

        BigDecimal balance = billing.getTotalAmount()
                .subtract(billing.getPaidAmount());

        billing.setBalanceAmount(
                balance.setScale(2, RoundingMode.HALF_UP));
    }

    private void updateBillingStatus(Billing billing) {

        if (billing.getStatus() == BillingStatus.CANCELLED) {
            return;
        }

        if (billing.getBalanceAmount().compareTo(BigDecimal.ZERO) == 0) {
            billing.setStatus(BillingStatus.PAID);
        } else if (billing.getPaidAmount().compareTo(BigDecimal.ZERO) > 0) {
            billing.setStatus(BillingStatus.PARTIALLY_PAID);
        } else if (billing.getDueDate() != null
                && billing.getDueDate().isBefore(LocalDate.now())) {
            billing.setStatus(BillingStatus.OVERDUE);
        } else {
            billing.setStatus(BillingStatus.PENDING);
        }
    }
}
