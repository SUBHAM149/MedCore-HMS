
package com.medcore.hms.modules.billing.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.billing.dto.request.BillingRequest;
import com.medcore.hms.modules.billing.dto.response.BillingResponse;
import com.medcore.hms.modules.billing.entity.Billing;
import com.medcore.hms.modules.billing.enums.BillingStatus;

@Component
public class BillingMapper {

    public Billing toEntity(BillingRequest request) {

        Billing billing = new Billing();

        billing.setInvoiceNumber(request.getInvoiceNumber());
        billing.setIssueDate(request.getIssueDate());
        billing.setDueDate(request.getDueDate());
        billing.setConsultationFee(request.getConsultationFee());
        billing.setAdditionalCharges(request.getAdditionalCharges());
        billing.setDiscountAmount(request.getDiscountAmount());
        billing.setTaxAmount(request.getTaxAmount());
        billing.setDescription(request.getDescription());

        billing.setPaidAmount(java.math.BigDecimal.ZERO);
        billing.setStatus(BillingStatus.PENDING);

        return billing;
    }

    public BillingResponse toResponse(Billing billing) {

        BillingResponse response = new BillingResponse();

        response.setId(billing.getId());
        response.setInvoiceNumber(billing.getInvoiceNumber());

        response.setPatientId(billing.getPatient().getId());
        response.setPatientCode(billing.getPatient().getPatientCode());

        String patientName =
                billing.getPatient().getUser().getFirstName()
                + " "
                + billing.getPatient().getUser().getLastName();

        response.setPatientName(patientName);

        response.setAppointmentId(
                billing.getAppointment() == null
                        ? null
                        : billing.getAppointment().getId()
        );

        response.setIssueDate(billing.getIssueDate());
        response.setDueDate(billing.getDueDate());
        response.setConsultationFee(billing.getConsultationFee());
        response.setAdditionalCharges(billing.getAdditionalCharges());
        response.setDiscountAmount(billing.getDiscountAmount());
        response.setTaxAmount(billing.getTaxAmount());
        response.setTotalAmount(billing.getTotalAmount());
        response.setPaidAmount(billing.getPaidAmount());
        response.setBalanceAmount(billing.getBalanceAmount());
        response.setDescription(billing.getDescription());
        response.setStatus(billing.getStatus());
        response.setCreatedAt(billing.getCreatedAt());

        return response;
    }
}
