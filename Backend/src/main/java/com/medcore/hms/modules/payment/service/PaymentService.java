
package com.medcore.hms.modules.payment.service;

import java.util.List;

import com.medcore.hms.modules.payment.dto.PaymentRequest;
import com.medcore.hms.modules.payment.dto.PaymentResponse;

public interface PaymentService {

    PaymentResponse createPayment(PaymentRequest request);

    PaymentResponse getPaymentById(Long id);

    List<PaymentResponse> getAllPayments();

    List<PaymentResponse> getPaymentsByBilling(Long billingId);

    PaymentResponse confirmPayment(Long id, String transactionReference);

    PaymentResponse failPayment(Long id);

    void deletePayment(Long id);
}
