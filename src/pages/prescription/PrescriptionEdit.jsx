
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import prescriptionService from '../../services/prescriptionService';
import patientService from '../../services/patientService';
import doctorService from '../../services/doctorService';
import './PrescriptionEdit.css';

function PrescriptionEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    patientId: '',
    doctorId: '',
    prescriptionDate: '',
    diagnosis: '',
    medicines: '',
    instructions: '',
    followUpDate: '',
    status: 'ACTIVE'
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const [prescription, patientData, doctorData] = await Promise.all([
          prescriptionService.getPrescriptionById(id),
          patientService.getAllPatients(),
          doctorService.getAllDoctors()
        ]);

        setFormData({
          patientId: prescription.patientId ?? '',
          doctorId: prescription.doctorId ?? '',
          prescriptionDate: prescription.prescriptionDate ?? '',
          diagnosis: prescription.diagnosis ?? '',
          medicines: prescription.medicines ?? '',
          instructions: prescription.instructions ?? '',
          followUpDate: prescription.followUpDate ?? '',
          status: prescription.status ?? 'ACTIVE'
        });

        setPatients(Array.isArray(patientData) ? patientData : patientData.content || []);
        setDoctors(Array.isArray(doctorData) ? doctorData : doctorData.content || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load prescription data.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const payload = {
        ...formData,
        patientId: Number(formData.patientId),
        doctorId: Number(formData.doctorId),
        followUpDate: formData.followUpDate || null
      };

      await prescriptionService.updatePrescription(id, payload);
      navigate(`/prescriptions/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update prescription.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="prescription-edit-page">Loading prescription...</div>;
  }

  return (
    <div className="prescription-edit-page">
      <div className="prescription-edit-header">
        <div>
          <h2>✏️ Edit Prescription</h2>
          <p>Update prescription information and treatment details.</p>
        </div>

        <Link to={`/prescriptions/${id}`} className="prescription-edit-back">
          ← Back to Details
        </Link>
      </div>

      {error && <div className="prescription-edit-error">{error}</div>}

      <form className="prescription-edit-card" onSubmit={handleSubmit}>
        <div className="prescription-edit-grid">

          <div className="prescription-edit-field">
            <label>Patient *</label>
            <select name="patientId" value={formData.patientId} onChange={handleChange} required>
              <option value="">Select Patient</option>
              {patients.map(patient => (
                <option key={patient.id} value={patient.id}>
                  {patient.firstName} {patient.lastName} (ID: {patient.id})
                </option>
              ))}
            </select>
          </div>

          <div className="prescription-edit-field">
            <label>Doctor *</label>
            <select name="doctorId" value={formData.doctorId} onChange={handleChange} required>
              <option value="">Select Doctor</option>
              {doctors.map(doctor => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.firstName} {doctor.lastName} (ID: {doctor.id})
                </option>
              ))}
            </select>
          </div>

          <div className="prescription-edit-field">
            <label>Prescription Date *</label>
            <input
              type="date"
              name="prescriptionDate"
              value={formData.prescriptionDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="prescription-edit-field">
            <label>Follow-up Date</label>
            <input
              type="date"
              name="followUpDate"
              value={formData.followUpDate}
              onChange={handleChange}
            />
          </div>

          <div className="prescription-edit-field full-width">
            <label>Diagnosis *</label>
            <textarea
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>

          <div className="prescription-edit-field full-width">
            <label>Medicines *</label>
            <textarea
              name="medicines"
              value={formData.medicines}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>

          <div className="prescription-edit-field full-width">
            <label>Instructions</label>
            <textarea
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <div className="prescription-edit-field">
            <label>Status *</label>
            <select name="status" value={formData.status} onChange={handleChange} required>
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
              <option value="PENDING">PENDING</option>
              <option value="DELETED">DELETED</option>
            </select>
          </div>

        </div>

        <div className="prescription-edit-actions">
          <Link to={`/prescriptions/${id}`} className="prescription-cancel-btn">
            Cancel
          </Link>

          <button type="submit" disabled={saving}>
            {saving ? 'Updating...' : '💾 Update Prescription'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default PrescriptionEdit;
