
package com.medcore.hms.modules.audit.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.medcore.hms.modules.audit.dto.request.AuditRequest;
import com.medcore.hms.modules.audit.dto.response.AuditResponse;
import com.medcore.hms.modules.audit.entity.AuditLog;
import com.medcore.hms.modules.audit.mapper.AuditMapper;
import com.medcore.hms.modules.audit.repository.AuditRepository;
import com.medcore.hms.modules.audit.service.AuditService;

@Service
@Transactional
public class AuditServiceImpl implements AuditService {

    private final AuditRepository auditRepository;
    private final AuditMapper auditMapper;

    public AuditServiceImpl(
            AuditRepository auditRepository,
            AuditMapper auditMapper) {

        this.auditRepository = auditRepository;
        this.auditMapper = auditMapper;
    }

    @Override
    public AuditResponse create(AuditRequest request) {

        validateRequest(request);

        AuditLog auditLog = auditMapper.toEntity(request);

        AuditLog savedAudit = auditRepository.save(auditLog);

        return auditMapper.toResponse(savedAudit);
    }

    @Override
    @Transactional(readOnly = true)
    public AuditResponse getById(Long id) {

        AuditLog auditLog = findAudit(id);

        return auditMapper.toResponse(auditLog);
    }

    @Override
    @Transactional(readOnly = true)
    public List<AuditResponse> getAll() {

        return auditRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(auditMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<AuditResponse> getByEntity(
            String entityName,
            Long entityId) {

        return auditRepository
                .findByEntityNameAndEntityId(entityName, entityId)
                .stream()
                .map(auditMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<AuditResponse> getByPerformedBy(String performedBy) {

        return auditRepository.findByPerformedBy(performedBy)
                .stream()
                .map(auditMapper::toResponse)
                .toList();
    }

    private AuditLog findAudit(Long id) {

        return auditRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Audit record not found with ID: " + id));
    }

    private void validateRequest(AuditRequest request) {

        if (request == null) {
            throw new IllegalArgumentException(
                    "Audit request is required");
        }

        if (request.getAction() == null) {
            throw new IllegalArgumentException(
                    "Audit action is required");
        }

        if (request.getEntityName() == null
                || request.getEntityName().isBlank()) {
            throw new IllegalArgumentException(
                    "Entity name is required");
        }

        if (request.getPerformedBy() == null
                || request.getPerformedBy().isBlank()) {
            throw new IllegalArgumentException(
                    "Performed by is required");
        }
    }
}
