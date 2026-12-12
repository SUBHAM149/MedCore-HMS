
package com.medcore.hms.modules.payment.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.payment.entity.Payment;
import com.medcore.hms.modules.payment.enums.PaymentStatus;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    List<Payment> findByBillingId(Long billingId);

    List<Payment> findByStatus(PaymentStatus status);

    Optional<Payment> findByTransactionReference(
            String transactionReference);

    boolean existsByTransactionReference(String transactionReference);
}
