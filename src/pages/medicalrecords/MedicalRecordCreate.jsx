
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft,
  FaFileMedical,
  FaUser,
  FaUserMd,
  FaCalendarAlt,
  FaSave,
  FaHeartbeat,
  FaStethoscope,
  FaClipboardList,
  FaSyncAlt,
  FaExclamationCircle,
  FaNotesMedical
} from 'react-icons/fa';

import medicalRecordService from '../../services/medicalRecordService';
import patientService from '../../services/patientService';
import doctorService from '../../services/doctorService';

import { useMedicalRecordCreateAnimation } from '../../animations/medicalRecordCreateAnimation';
import '../../styles/medicalRecordCreate.css';

function MedicalRecordCreate() {
  const navigate = useNavigate();
  const { getAnimationStyle } = useMedicalRecordCreateAnimation();

  const [formData, setFormData] = useState({
    recordNumber: '',
    patientId: '',
    doctorId: '',
    appointmentId: '',
    recordDate: '',
    symptoms: '',
    diagnosis: '',
    treatmentPlan: '',
    examinationNotes: '',
    followUpDate: '',
    status: 'ACTIVE'
  });

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const getResponseData = (response, key) => {
    const data = response?.data?.data ?? response?.data ?? response;

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.content)) return data.content;
    if (Array.isArray(data?.[key])) return data[key];

    return [];
  };

  const loadDropdownData = async () => {
    try {
      setLoadingOptions(true);
      setError('');

      const [patientResponse, doctorResponse] = await Promise.all([
        patientService.getAllPatients(),
        doctorService.getAllDoctors()
      ]);

      setPatients(getResponseData(patientResponse, 'patients'));
      setDoctors(getResponseData(doctorResponse, 'doctors'));
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load patients and doctors.'
      );
    } finally {
      setLoadingOptions(false);
    }
  };

  useEffect(() => {
    loadDropdownData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    if (!formData.recordNumber.trim()) {
      setError('Record number is required.');
      return;
    }

    if (!formData.patientId) {
      setError('Please select a patient.');
      return;
    }

    if (!formData.doctorId) {
      setError('Please select a doctor.');
      return;
    }

    if (!formData.recordDate) {
      setError('Record date is required.');
      return;
    }

    if (!formData.symptoms.trim()) {
      setError('Symptoms are required.');
      return;
    }

    if (!formData.diagnosis.trim()) {
      setError('Diagnosis is required.');
      return;
    }

    if (!formData.treatmentPlan.trim()) {
      setError('Treatment plan is required.');
      return;
    }

    if (
      formData.followUpDate &&
      formData.followUpDate < formData.recordDate
    ) {
      setError('Follow-up date cannot be before record date.');
      return;
    }

    const recordData = {
      recordNumber: formData.recordNumber.trim(),
      patientId: Number(formData.patientId),
      doctorId: Number(formData.doctorId),
      appointmentId: formData.appointmentId
        ? Number(formData.appointmentId)
        : null,
      recordDate: formData.recordDate,
      symptoms: formData.symptoms.trim(),
      diagnosis: formData.diagnosis.trim(),
      treatmentPlan: formData.treatmentPlan.trim(),
      examinationNotes: formData.examinationNotes.trim(),
      followUpDate: formData.followUpDate || null,
      status: formData.status
    };

    try {
      setLoading(true);

      await medicalRecordService.createMedicalRecord(recordData);

      setSuccess('Medical record created successfully!');

      setTimeout(() => {
        navigate('/medical-records');
      }, 1000);
    } catch (err) {
      console.error(
        'Medical record creation error:',
        err.response?.data || err
      );

      const responseData = err.response?.data;

      setError(
        responseData?.message ||
        responseData?.error ||
        (typeof responseData === 'string' ? responseData : '') ||
        'Failed to create medical record. Please check the form details.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="medical-record-create-page">
      <div className="medical-record-create-container">

        <div
          className="medical-record-create-header"
          style={getAnimationStyle(0)}
        >
          <div>
            <span className="medical-record-create-badge">
              <FaFileMedical /> MEDICAL RECORDS
            </span>

            <h1>Create Medical Record 🏥</h1>
            <p>Add patient clinical information and treatment details.</p>
          </div>

          <Link to="/medical-records" className="medical-record-back-btn">
            <FaArrowLeft /> Back to Records
          </Link>
        </div>

        {error && (
          <div className="medical-record-alert error">
            <FaExclamationCircle />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="medical-record-alert success">
            {success}
          </div>
        )}

        {loadingOptions ? (
          <div className="medical-record-loading">
            <FaSyncAlt className="spin" />
            <p>Loading patients and doctors...</p>
          </div>
        ) : (
          <form
            className="medical-record-create-form"
            onSubmit={handleSubmit}
          >

            <section
              className="medical-record-form-section"
              style={getAnimationStyle(1)}
            >
              <h2>
                <FaFileMedical /> Record Information
              </h2>

              <div className="medical-record-form-grid">

                <div className="medical-record-form-group">
                  <label>Record Number *</label>
                  <input
                    type="text"
                    name="recordNumber"
                    value={formData.recordNumber}
                    onChange={handleChange}
                    placeholder="Example: MR-1002"
                    required
                  />
                </div>

                <div className="medical-record-form-group">
                  <label>
                    <FaCalendarAlt /> Record Date *
                  </label>
                  <input
                    type="date"
                    name="recordDate"
                    value={formData.recordDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="medical-record-form-group">
                  <label>
                    <FaUser /> Select Patient *
                  </label>
                  <select
                    name="patientId"
                    value={formData.patientId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Select Patient --</option>

                    {patients.map((patient) => (
                      <option key={patient.id} value={patient.id}>
                        {patient.firstName} {patient.lastName}
                        {patient.patientCode
                          ? ` - ${patient.patientCode}`
                          : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="medical-record-form-group">
                  <label>
                    <FaUserMd /> Select Doctor *
                  </label>
                  <select
                    name="doctorId"
                    value={formData.doctorId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Select Doctor --</option>

                    {doctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.firstName} {doctor.lastName}
                        {doctor.doctorCode
                          ? ` - ${doctor.doctorCode}`
                          : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="medical-record-form-group">
                  <label>Appointment ID (Optional)</label>
                  <input
                    type="number"
                    name="appointmentId"
                    value={formData.appointmentId}
                    onChange={handleChange}
                    placeholder="Enter appointment ID"
                    min="1"
                  />
                </div>

                <div className="medical-record-form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="COMPLETED">COMPLETED</option>
                  </select>
                </div>

              </div>
            </section>

            <section
              className="medical-record-form-section"
              style={getAnimationStyle(2)}
            >
              <h2>
                <FaHeartbeat /> Clinical Information
              </h2>

              <div className="medical-record-form-grid">

                <div className="medical-record-form-group full-width">
                  <label>Symptoms *</label>
                  <textarea
                    name="symptoms"
                    value={formData.symptoms}
                    onChange={handleChange}
                    placeholder="Enter patient's reported symptoms..."
                    rows="3"
                    required
                  />
                </div>

                <div className="medical-record-form-group full-width">
                  <label>
                    <FaStethoscope /> Diagnosis *
                  </label>
                  <textarea
                    name="diagnosis"
                    value={formData.diagnosis}
                    onChange={handleChange}
                    placeholder="Enter doctor's diagnosis..."
                    rows="3"
                    required
                  />
                </div>

                <div className="medical-record-form-group full-width">
                  <label>
                    <FaClipboardList /> Treatment Plan *
                  </label>
                  <textarea
                    name="treatmentPlan"
                    value={formData.treatmentPlan}
                    onChange={handleChange}
                    placeholder="Enter approved treatment plan..."
                    rows="4"
                    required
                  />
                </div>

                <div className="medical-record-form-group full-width">
                  <label>
                    <FaNotesMedical /> Examination Notes
                  </label>
                  <textarea
                    name="examinationNotes"
                    value={formData.examinationNotes}
                    onChange={handleChange}
                    placeholder="Enter examination observations..."
                    rows="3"
                  />
                </div>

                <div className="medical-record-form-group">
                  <label>
                    <FaCalendarAlt /> Follow-up Date
                  </label>
                  <input
                    type="date"
                    name="followUpDate"
                    value={formData.followUpDate}
                    onChange={handleChange}
                    min={formData.recordDate || undefined}
                  />
                </div>

              </div>
            </section>

            <div className="medical-record-form-actions">
              <Link
                to="/medical-records"
                className="medical-record-cancel-btn"
              >
                <FaArrowLeft /> Cancel
              </Link>

              <button
                type="submit"
                className="medical-record-submit-btn"
                disabled={loading || loadingOptions}
              >
                {loading ? (
                  <>
                    <FaSyncAlt className="spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <FaSave /> Create Medical Record
                  </>
                )}
              </button>
            </div>

          </form>
        )}
      </div>
    </div>
  );
}

export default MedicalRecordCreate;
