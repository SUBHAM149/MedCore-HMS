
package com.medcore.hms.modules.audit.service;

import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.audit.dto.request.AuditRequest;
import com.medcore.hms.modules.audit.enums.AuditAction;

@Component
public class AuditLogger {

    private final AuditService auditService;

    public AuditLogger(AuditService auditService) {
        this.auditService = auditService;
    }

    @Transactional(propagation = Propagation.MANDATORY)
    public void log(
            AuditAction action,
            String entityName,
            Long entityId,
            String performedBy,
            String description,
            String ipAddress) {

        AuditRequest request = new AuditRequest();

        request.setAction(action);
        request.setEntityName(entityName);
        request.setEntityId(entityId);
        request.setPerformedBy(
                performedBy == null || performedBy.isBlank()
                        ? "SYSTEM"
                        : performedBy);
        request.setDescription(description);
        request.setIpAddress(ipAddress);

        auditService.create(request);
    }
}
