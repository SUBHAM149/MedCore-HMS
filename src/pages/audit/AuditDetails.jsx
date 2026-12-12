
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import auditService from '../../services/auditService';
import './AuditDetails.css';

function AuditDetails() {
  const { id } = useParams();

  const [auditLog, setAuditLog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadAuditLog = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await auditService.getAuditLogById(id);
        setAuditLog(response?.data || response);
      } catch (err) {
        console.error('Error loading audit log:', err);
        setError(
          err.response?.data?.message || 'Failed to load audit log.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadAuditLog();
  }, [id]);

  if (loading) {
    return (
      <div className="audit-details-page">
        <div className="audit-details-message">⏳ Loading audit details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="audit-details-page">
        <div className="audit-details-message error">{error}</div>
        <Link to="/audit" className="audit-back-btn">← Back to Audit Logs</Link>
      </div>
    );
  }

  if (!auditLog) {
    return (
      <div className="audit-details-page">
        <div className="audit-details-message">Audit log not found.</div>
        <Link to="/audit" className="audit-back-btn">← Back to Audit Logs</Link>
      </div>
    );
  }

  const details = [
    { label: 'Audit ID', value: auditLog.id },
    { label: 'Action', value: auditLog.action },
    { label: 'Entity', value: auditLog.entityName || 'Not available' },
    { label: 'Entity ID', value: auditLog.entityId ?? 'Not available' },
    { label: 'Performed By', value: auditLog.performedBy || 'SYSTEM' },
    { label: 'IP Address', value: auditLog.ipAddress || 'Not available' },
    {
      label: 'Created At',
      value: auditLog.createdAt
        ? new Date(auditLog.createdAt).toLocaleString()
        : 'Not available'
    }
  ];

  return (
    <div className="audit-details-page">
      <div className="audit-details-header">
        <div>
          <span className="audit-details-eyebrow">SYSTEM ACTIVITY</span>
          <h2>📋 Audit Log Details</h2>
          <p>Complete information about this recorded activity.</p>
        </div>

        <Link to="/audit" className="audit-back-btn">
          ← Back to Audit Logs
        </Link>
      </div>

      <div className="audit-details-card">
        <div className="audit-details-card-header">
          <div>
            <span>ACTIVITY RECORD</span>
            <h3>Audit Log #{auditLog.id}</h3>
          </div>

          <span className="audit-action-badge">
            {auditLog.action || 'UNKNOWN'}
          </span>
        </div>

        <div className="audit-details-grid">
          {details.map((item) => (
            <div className="audit-detail-item" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}

          <div className="audit-detail-item audit-description">
            <span>Description</span>
            <strong>
              {auditLog.description || 'No description available'}
            </strong>
          </div>
        </div>

        <div className="audit-details-footer">
          <Link to="/audit" className="audit-back-btn">
            ← Back to Audit Logs
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AuditDetails;
