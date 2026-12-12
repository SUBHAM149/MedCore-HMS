
import api from './api';

const BASE_URL = '/audit';

const auditService = {
  // Get all audit logs
  getAllAuditLogs: async () =>
    (await api.get(BASE_URL)).data,

  // Get audit log by ID
  getAuditLogById: async (id) =>
    (await api.get(`${BASE_URL}/${id}`)).data,

  // Get logs by entity
  getAuditLogsByEntity: async (entity) =>
    (await api.get(`${BASE_URL}/entity/${entity}`)).data,

  // Get logs by user
  getAuditLogsByUser: async (user) =>
    (await api.get(`${BASE_URL}/user/${encodeURIComponent(user)}`)).data,

  // Get logs by action
  getAuditLogsByAction: async (action) =>
    (await api.get(`${BASE_URL}/action/${action}`)).data,

  // Create audit log
  createAuditLog: async (auditData) =>
    (await api.post(BASE_URL, auditData)).data
};

export default auditService;
