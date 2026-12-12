
package com.medcore.hms.modules.audit.mapper;

import org.springframework.stereotype.Component;

import com.medcore.hms.modules.audit.dto.request.AuditRequest;
import com.medcore.hms.modules.audit.dto.response.AuditResponse;
import com.medcore.hms.modules.audit.entity.AuditLog;

@Component
public class AuditMapper {

    public AuditLog toEntity(AuditRequest request) {

        AuditLog auditLog = new AuditLog();

        auditLog.setAction(request.getAction());
        auditLog.setEntityName(request.getEntityName());
        auditLog.setEntityId(request.getEntityId());
        auditLog.setPerformedBy(request.getPerformedBy());
        auditLog.setDescription(request.getDescription());
        auditLog.setIpAddress(request.getIpAddress());

        return auditLog;
    }

    public AuditResponse toResponse(AuditLog auditLog) {

        AuditResponse response = new AuditResponse();

        response.setId(auditLog.getId());
        response.setAction(auditLog.getAction());
        response.setEntityName(auditLog.getEntityName());
        response.setEntityId(auditLog.getEntityId());
        response.setPerformedBy(auditLog.getPerformedBy());
        response.setDescription(auditLog.getDescription());
        response.setIpAddress(auditLog.getIpAddress());
        response.setCreatedAt(auditLog.getCreatedAt());

        return response;
    }
}
