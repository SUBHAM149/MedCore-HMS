
package com.medcore.hms.modules.payment.mapper;

import com.medcore.hms.modules.billing.entity.Billing;
import com.medcore.hms.modules.payment.dto.PaymentRequest;
import com.medcore.hms.modules.payment.dto.PaymentResponse;
import com.medcore.hms.modules.payment.entity.Payment;
import com.medcore.hms.modules.payment.enums.PaymentStatus;

import org.springframework.stereotype.Component;

@Component
public class PaymentMapper {

    public Payment toEntity(PaymentRequest request, Billing billing) {

        Payment payment = new Payment();

        payment.setBilling(billing);
        payment.setAmount(request.getAmount());
        payment.setPaymentMethod(request.getPaymentMethod());
        payment.setStatus(PaymentStatus.PENDING);
        payment.setRemarks(request.getRemarks());

        return payment;
    }

    public PaymentResponse toResponse(Payment payment) {

        PaymentResponse response = new PaymentResponse();

        response.setId(payment.getId());
        response.setBillingId(payment.getBilling().getId());
        response.setAmount(payment.getAmount());
        response.setPaymentMethod(payment.getPaymentMethod());
        response.setStatus(payment.getStatus());
        response.setTransactionReference(
                payment.getTransactionReference());
        response.setPaymentDate(payment.getPaymentDate());
        response.setRemarks(payment.getRemarks());

        return response;
    }
}
