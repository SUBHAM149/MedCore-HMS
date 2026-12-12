
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import prescriptionService from '../../services/prescriptionService';
import generatePrescriptionPdf from '../../utils/prescriptionPdf';
import './PrescriptionDetails.css';

function PrescriptionDetails() {
  const { id } = useParams();

  const [prescription, setPrescription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPrescription = async () => {
      try {
        const data = await prescriptionService.getPrescriptionById(id);
        setPrescription(data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Failed to load prescription details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPrescription();
  }, [id]);

  if (loading) {
    return (
      <div className="prescription-details-page">
        <div className="prescription-loading">Loading prescription...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="prescription-details-page">
        <div className="prescription-error">{error}</div>
        <Link to="/prescriptions" className="prescription-back-btn">
          ← Back to Prescriptions
        </Link>
      </div>
    );
  }

  if (!prescription) {
    return (
      <div className="prescription-details-page">
        <div className="prescription-error">Prescription not found.</div>
        <Link to="/prescriptions" className="prescription-back-btn">
          ← Back to Prescriptions
        </Link>
      </div>
    );
  }

  const fields = [
    ['Prescription ID', prescription.id],
    ['Patient ID', prescription.patientId],
    ['Doctor ID', prescription.doctorId],
    ['Prescription Date', prescription.prescriptionDate],
    ['Follow-up Date', prescription.followUpDate || 'Not scheduled'],
    ['Status', prescription.status]
  ];

  return (
    <div className="prescription-details-page">
      <div className="prescription-details-header">
        <div>
          <h2>💊 Prescription Details</h2>
          <p>View and manage complete prescription information.</p>
        </div>

        <div className="prescription-details-actions">
          <Link to="/prescriptions" className="prescription-back-btn">
            ← Back
          </Link>

          <Link
            to={`/prescriptions/${id}/edit`}
            className="prescription-edit-btn"
          >
            ✏️ Edit
          </Link>

          <button
            type="button"
            className="prescription-pdf-btn"
            onClick={() => generatePrescriptionPdf(prescription)}
          >
            📄 Generate PDF
          </button>
        </div>
      </div>

      <div className="prescription-details-card">
        <div className="prescription-section-heading">
          <span>📋</span>
          <h3>Prescription Information</h3>
        </div>

        <div className="prescription-info-grid">
          {fields.map(([label, value]) => (
            <div className="prescription-info-item" key={label}>
              <span>{label}</span>
              <strong>{value ?? '—'}</strong>
            </div>
          ))}
        </div>

        <div className="prescription-description">
          <h3>🩺 Diagnosis</h3>
          <p>{prescription.diagnosis || 'Not provided'}</p>
        </div>

        <div className="prescription-description">
          <h3>💊 Medicines</h3>
          <p>{prescription.medicines || 'Not provided'}</p>
        </div>

        <div className="prescription-description">
          <h3>📝 Instructions</h3>
          <p>{prescription.instructions || 'No instructions provided'}</p>
        </div>

        <div className="prescription-footer">
          <span>MEDCORE HMS</span>
          <span>Healthcare Management System</span>
        </div>
      </div>
    </div>
  );
}

export default PrescriptionDetails;
