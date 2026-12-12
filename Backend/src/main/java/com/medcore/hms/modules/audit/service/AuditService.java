
package com.medcore.hms.modules.audit.service;

import java.util.List;

import com.medcore.hms.modules.audit.dto.request.AuditRequest;
import com.medcore.hms.modules.audit.dto.response.AuditResponse;

public interface AuditService {

    AuditResponse create(AuditRequest request);

    AuditResponse getById(Long id);

    List<AuditResponse> getAll();

    List<AuditResponse> getByEntity(
            String entityName,
            Long entityId);

    List<AuditResponse> getByPerformedBy(String performedBy);
}
