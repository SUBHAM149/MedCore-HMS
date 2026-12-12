
package com.medcore.hms.modules.billing.service;

import java.util.List;

import com.medcore.hms.modules.billing.dto.request.BillingRequest;
import com.medcore.hms.modules.billing.dto.response.BillingResponse;
import com.medcore.hms.modules.billing.enums.BillingStatus;

public interface BillingService {

    BillingResponse create(BillingRequest request);

    BillingResponse getById(Long id);

    BillingResponse getByInvoiceNumber(String invoiceNumber);

    List<BillingResponse> getAll();

    List<BillingResponse> getByPatientId(Long patientId);

    List<BillingResponse> getByStatus(BillingStatus status);

    BillingResponse update(Long id, BillingRequest request);

    BillingResponse recordPayment(Long id, java.math.BigDecimal amount);

    void delete(Long id);
}
