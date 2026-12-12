
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import prescriptionService from '../../services/prescriptionService';
import patientService from '../../services/patientService';
import doctorService from '../../services/doctorService';
import './PrescriptionCreate.css';

const statuses = ['ACTIVE', 'INACTIVE', 'PENDING', 'DELETED'];

function PrescriptionCreate() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    patientId: '',
    doctorId: '',
    prescriptionDate: new Date().toISOString().slice(0, 10),
    diagnosis: '',
    medicines: '',
    instructions: '',
    followUpDate: '',
    status: 'ACTIVE'
  });

  useEffect(() => {
    loadFormData();
  }, []);

  const loadFormData = async () => {
    try {
      setLoadingData(true);

      const [patientData, doctorData] = await Promise.all([
        patientService.getAllPatients(),
        doctorService.getAllDoctors()
      ]);

      setPatients(Array.isArray(patientData) ? patientData : []);
      setDoctors(Array.isArray(doctorData) ? doctorData : []);
    } catch (err) {
      setError('Unable to load patients or doctors.');
    } finally {
      setLoadingData(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.patientId || !form.doctorId) {
      setError('Please select both patient and doctor.');
      return;
    }

    try {
      setSaving(true);

      const payload = {
        ...form,
        patientId: Number(form.patientId),
        doctorId: Number(form.doctorId),
        followUpDate: form.followUpDate || null
      };

      await prescriptionService.createPrescription(payload);
      navigate('/prescriptions');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create prescription.');
    } finally {
      setSaving(false);
    }
  };

  if (loadingData) {
    return <div className="prescription-create-page">Loading patients and doctors...</div>;
  }

  return (
    <div className="prescription-create-page">
      <div className="prescription-create-header">
        <div>
          <span className="prescription-create-eyebrow">MEDCORE HMS</span>
          <h2>💊 Create Prescription</h2>
          <p>Prepare a new patient prescription.</p>
        </div>

        <Link to="/prescriptions" className="prescription-create-back">
          ← Back to Prescriptions
        </Link>
      </div>

      {error && <div className="prescription-create-error">{error}</div>}

      <form className="prescription-create-card" onSubmit={handleSubmit}>
        <h3>🩺 Prescription Information</h3>

        <div className="prescription-create-grid">
          <div className="prescription-create-field">
            <label>Patient</label>
            <select name="patientId" value={form.patientId} onChange={handleChange} required>
              <option value="">Select Patient</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.firstName} {patient.lastName} — {patient.patientCode || `ID ${patient.id}`}
                </option>
              ))}
            </select>
          </div>

          <div className="prescription-create-field">
            <label>Doctor</label>
            <select name="doctorId" value={form.doctorId} onChange={handleChange} required>
              <option value="">Select Doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.firstName} {doctor.lastName} — {doctor.doctorCode || `ID ${doctor.id}`}
                </option>
              ))}
            </select>
          </div>

          <div className="prescription-create-field">
            <label>Prescription Date</label>
            <input
              type="date"
              name="prescriptionDate"
              value={form.prescriptionDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="prescription-create-field">
            <label>Follow-up Date</label>
            <input
              type="date"
              name="followUpDate"
              value={form.followUpDate}
              min={form.prescriptionDate}
              onChange={handleChange}
            />
          </div>

          <div className="prescription-create-field">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="prescription-create-field">
          <label>Diagnosis</label>
          <textarea
            name="diagnosis"
            rows="3"
            value={form.diagnosis}
            onChange={handleChange}
            placeholder="Enter patient diagnosis"
            required
          />
        </div>

        <div className="prescription-create-field">
          <label>Medicines</label>
          <textarea
            name="medicines"
            rows="5"
            value={form.medicines}
            onChange={handleChange}
            placeholder="Enter medicine name, dosage, frequency and duration"
            required
          />
        </div>

        <div className="prescription-create-field">
          <label>Instructions</label>
          <textarea
            name="instructions"
            rows="4"
            value={form.instructions}
            onChange={handleChange}
            placeholder="Enter additional instructions"
          />
        </div>

        <button type="submit" className="prescription-create-submit" disabled={saving}>
          {saving ? 'Creating...' : '💾 Create Prescription'}
        </button>
      </form>
    </div>
  );
}

export default PrescriptionCreate;
