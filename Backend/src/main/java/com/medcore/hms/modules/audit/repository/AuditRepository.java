
package com.medcore.hms.modules.audit.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.medcore.hms.modules.audit.entity.AuditLog;

@Repository
public interface AuditRepository extends JpaRepository<AuditLog, Long> {

    List<AuditLog> findByEntityNameAndEntityId(
            String entityName,
            Long entityId);

    List<AuditLog> findByPerformedBy(String performedBy);

    List<AuditLog> findAllByOrderByCreatedAtDesc();
}
