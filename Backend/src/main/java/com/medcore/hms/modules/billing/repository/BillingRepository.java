
package com.medcore.hms.modules.billing.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.billing.entity.Billing;
import com.medcore.hms.modules.billing.enums.BillingStatus;

@Repository
public interface BillingRepository extends JpaRepository<Billing, Long> {

    Optional<Billing> findByInvoiceNumber(String invoiceNumber);

    boolean existsByInvoiceNumber(String invoiceNumber);

    List<Billing> findByPatientId(Long patientId);

    List<Billing> findByStatus(BillingStatus status);

    List<Billing> findAllByOrderByCreatedAtDesc();
}
