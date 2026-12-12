
package com.medcore.hms.modules.payment.service.impl;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.audit.enums.AuditAction;
import com.medcore.hms.modules.audit.service.AuditLogger;
import com.medcore.hms.modules.billing.entity.Billing;
import com.medcore.hms.modules.billing.repository.BillingRepository;
import com.medcore.hms.modules.payment.dto.PaymentRequest;
import com.medcore.hms.modules.payment.dto.PaymentResponse;
import com.medcore.hms.modules.payment.entity.Payment;
import com.medcore.hms.modules.payment.enums.PaymentStatus;
import com.medcore.hms.modules.payment.mapper.PaymentMapper;
import com.medcore.hms.modules.payment.repository.PaymentRepository;
import com.medcore.hms.modules.payment.service.PaymentService;

@Service
@Transactional
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final BillingRepository billingRepository;
    private final PaymentMapper paymentMapper;
    private final AuditLogger auditLogger;

    public PaymentServiceImpl(
            PaymentRepository paymentRepository,
            BillingRepository billingRepository,
            PaymentMapper paymentMapper,
            AuditLogger auditLogger) {

        this.paymentRepository = paymentRepository;
        this.billingRepository = billingRepository;
        this.paymentMapper = paymentMapper;
        this.auditLogger = auditLogger;
    }

    // CREATE PAYMENT
    @Override
    public PaymentResponse createPayment(PaymentRequest request) {

        if (request == null || request.getBillingId() == null
                || request.getAmount() == null
                || request.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException(
                    "Valid billing ID and payment amount are required");
        }

        Billing billing = billingRepository.findById(request.getBillingId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Billing not found"));

        if (billing.getBalanceAmount() == null
                || request.getAmount().compareTo(
                        billing.getBalanceAmount()) > 0) {
            throw new IllegalArgumentException(
                    "Payment amount exceeds outstanding balance");
        }

        Payment payment = paymentMapper.toEntity(request, billing);
        payment.setTransactionReference("TXN-" + UUID.randomUUID());

        Payment savedPayment = paymentRepository.save(payment);

        auditLogger.log(
                AuditAction.CREATE,
                "PAYMENT",
                savedPayment.getId(),
                "SYSTEM",
                "Payment initiated for invoice " + billing.getInvoiceNumber(),
                "127.0.0.1"
        );

        return paymentMapper.toResponse(savedPayment);
    }

    // GET PAYMENT BY ID
    @Override
    @Transactional(readOnly = true)
    public PaymentResponse getPaymentById(Long id) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Payment not found"));

        return paymentMapper.toResponse(payment);
    }

    // GET ALL PAYMENTS
    @Override
    @Transactional(readOnly = true)
    public List<PaymentResponse> getAllPayments() {

        return paymentRepository.findAll()
                .stream()
                .map(paymentMapper::toResponse)
                .collect(Collectors.toList());
    }

    // GET PAYMENTS BY BILLING
    @Override
    @Transactional(readOnly = true)
    public List<PaymentResponse> getPaymentsByBilling(Long billingId) {

        if (!billingRepository.existsById(billingId)) {
            throw new IllegalArgumentException("Billing not found");
        }

        return paymentRepository.findByBillingId(billingId)
                .stream()
                .map(paymentMapper::toResponse)
                .collect(Collectors.toList());
    }

    // CONFIRM PAYMENT
    @Override
    public PaymentResponse confirmPayment(
            Long id, String transactionReference) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Payment not found"));

        if (payment.getStatus() != PaymentStatus.PENDING) {
            throw new IllegalArgumentException(
                    "Only pending payments can be confirmed");
        }

        if (transactionReference == null
                || transactionReference.isBlank()) {
            throw new IllegalArgumentException(
                    "Transaction reference is required");
        }

        if (paymentRepository.existsByTransactionReference(transactionReference)
                && !transactionReference.equals(
                        payment.getTransactionReference())) {
            throw new IllegalArgumentException(
                    "Transaction reference already exists");
        }

        Billing billing = payment.getBilling();
        BigDecimal balance = billing.getBalanceAmount();

        if (balance == null
                || payment.getAmount().compareTo(balance) > 0) {
            throw new IllegalArgumentException(
                    "Payment exceeds current outstanding balance");
        }

        payment.setStatus(PaymentStatus.SUCCESS);
        payment.setTransactionReference(transactionReference);
        payment.setPaymentDate(LocalDateTime.now());

        BigDecimal newPaidAmount = billing.getPaidAmount()
                .add(payment.getAmount());

        BigDecimal newBalance = billing.getTotalAmount()
                .subtract(newPaidAmount);

        billing.setPaidAmount(newPaidAmount);
        billing.setBalanceAmount(newBalance);

        Payment confirmedPayment = paymentRepository.save(payment);

        auditLogger.log(
                AuditAction.UPDATE,
                "PAYMENT",
                confirmedPayment.getId(),
                "SYSTEM",
                "Payment confirmed successfully. Transaction: "
                        + transactionReference,
                "127.0.0.1"
        );

        return paymentMapper.toResponse(confirmedPayment);
    }

    // FAIL PAYMENT
    @Override
    public PaymentResponse failPayment(Long id) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Payment not found"));

        if (payment.getStatus() != PaymentStatus.PENDING) {
            throw new IllegalArgumentException(
                    "Only pending payments can be marked failed");
        }

        payment.setStatus(PaymentStatus.FAILED);

        Payment failedPayment = paymentRepository.save(payment);

        auditLogger.log(
                AuditAction.UPDATE,
                "PAYMENT",
                failedPayment.getId(),
                "SYSTEM",
                "Payment marked as failed",
                "127.0.0.1"
        );

        return paymentMapper.toResponse(failedPayment);
    }

    // DELETE PAYMENT
    @Override
    public void deletePayment(Long id) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Payment not found"));

        if (payment.getStatus() == PaymentStatus.SUCCESS) {
            throw new IllegalArgumentException(
                    "Successful payment cannot be deleted");
        }

        paymentRepository.delete(payment);
    }
}
