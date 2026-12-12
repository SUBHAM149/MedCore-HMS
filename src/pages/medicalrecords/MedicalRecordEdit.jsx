
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
    FaArrowLeft,
    FaFileMedical,
    FaUser,
    FaUserMd,
    FaCalendarAlt,
    FaSave,
    FaTimes,
    FaClipboardList,
    FaNotesMedical,
    FaCheckCircle
} from 'react-icons/fa';

import medicalRecordService from '../../services/medicalRecordService';
import { useMedicalRecordEditAnimation } from '../../animations/medicalRecordEditAnimation';
import '../../styles/medicalRecordEdit.css';

function MedicalRecordEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getAnimationStyle } = useMedicalRecordEditAnimation();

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

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchMedicalRecord();
    }, [id]);

    const fetchMedicalRecord = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await medicalRecordService.getMedicalRecordById(id);
            const record = response?.data?.data ?? response?.data ?? response;

            setFormData({
                recordNumber: record.recordNumber || '',
                patientId: record.patientId ?? '',
                doctorId: record.doctorId ?? '',
                appointmentId: record.appointmentId ?? '',
                recordDate: String(record.recordDate || record.date || '').slice(0, 10),
                symptoms: record.symptoms || '',
                diagnosis: record.diagnosis || '',
                treatmentPlan: record.treatmentPlan || '',
                examinationNotes: record.examinationNotes || '',
                followUpDate: String(
                    record.followUpDate || record.followupDate || ''
                ).slice(0, 10),
                status: record.status || 'ACTIVE'
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load medical record. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (
            !formData.recordNumber.trim() ||
            !formData.patientId ||
            !formData.doctorId ||
            !formData.recordDate ||
            !formData.symptoms.trim() ||
            !formData.diagnosis.trim() ||
            !formData.treatmentPlan.trim()
        ) {
            setError('Please fill all required fields.');
            return;
        }

        if (
            formData.followUpDate &&
            formData.followUpDate < formData.recordDate
        ) {
            setError('Follow-up date cannot be earlier than record date.');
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
            setSubmitting(true);

            await medicalRecordService.updateMedicalRecord(id, recordData);

            setSuccess('Medical record updated successfully!');

            setTimeout(() => {
                navigate(`/medical-records/${id}`);
            }, 1000);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to update medical record. Please try again.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="medical-record-edit-loading">
                <div className="medical-record-edit-spinner"></div>
                <p>Loading medical record...</p>
            </div>
        );
    }

    if (error && !formData.recordNumber) {
        return (
            <div className="medical-record-edit-error-page">
                <FaFileMedical size={45} />
                <h3>Medical Record Not Found</h3>
                <p>{error}</p>
                <button
                    type="button"
                    className="medical-record-edit-submit"
                    onClick={() => navigate('/medical-records')}
                >
                    Back to Medical Records
                </button>
            </div>
        );
    }

    return (
        <div className="medical-record-edit-page">
            <div className="medical-record-edit-container">

                <div
                    className="medical-record-edit-header"
                    style={getAnimationStyle(0)}
                >
                    <div>
                        <span className="medical-record-edit-badge">
                            <FaFileMedical /> Medical Records
                        </span>

                        <h2>Edit Medical Record</h2>
                        <p>Update patient medical record information.</p>
                    </div>

                    <Link
                        to={`/medical-records/${id}`}
                        className="medical-record-edit-back"
                    >
                        <FaArrowLeft /> Back to Details
                    </Link>
                </div>

                {error && (
                    <div className="medical-record-edit-alert error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="medical-record-edit-alert success">
                        <FaCheckCircle /> {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div
                        className="medical-record-edit-card"
                        style={getAnimationStyle(1)}
                    >
                        <div className="medical-record-edit-card-header">
                            <FaClipboardList />
                            <h4>Record Information</h4>
                        </div>

                        <div className="medical-record-edit-card-body">
                            <div className="medical-record-edit-grid">

                                <div className="medical-record-edit-group">
                                    <label>Record Number *</label>
                                    <input
                                        type="text"
                                        name="recordNumber"
                                        value={formData.recordNumber}
                                        onChange={handleChange}
                                        placeholder="Enter record number"
                                        required
                                    />
                                </div>

                                <div className="medical-record-edit-group">
                                    <label><FaUser /> Patient ID *</label>
                                    <input
                                        type="number"
                                        name="patientId"
                                        value={formData.patientId}
                                        onChange={handleChange}
                                        placeholder="Enter patient ID"
                                        min="1"
                                        required
                                    />
                                </div>

                                <div className="medical-record-edit-group">
                                    <label><FaUserMd /> Doctor ID *</label>
                                    <input
                                        type="number"
                                        name="doctorId"
                                        value={formData.doctorId}
                                        onChange={handleChange}
                                        placeholder="Enter doctor ID"
                                        min="1"
                                        required
                                    />
                                </div>

                                <div className="medical-record-edit-group">
                                    <label>Appointment ID</label>
                                    <input
                                        type="number"
                                        name="appointmentId"
                                        value={formData.appointmentId}
                                        onChange={handleChange}
                                        placeholder="Optional appointment ID"
                                        min="1"
                                    />
                                </div>

                                <div className="medical-record-edit-group">
                                    <label><FaCalendarAlt /> Record Date *</label>
                                    <input
                                        type="date"
                                        name="recordDate"
                                        value={formData.recordDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="medical-record-edit-group">
                                    <label><FaCalendarAlt /> Follow-up Date</label>
                                    <input
                                        type="date"
                                        name="followUpDate"
                                        value={formData.followUpDate}
                                        onChange={handleChange}
                                        min={formData.recordDate || undefined}
                                    />
                                </div>

                                <div className="medical-record-edit-group">
                                    <label>Record Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >
                                        <option value="ACTIVE">Active</option>
                                        <option value="COMPLETED">Completed</option>
                                    </select>
                                </div>

                            </div>
                        </div>
                    </div>

                    <div
                        className="medical-record-edit-card"
                        style={getAnimationStyle(2)}
                    >
                        <div className="medical-record-edit-card-header">
                            <FaNotesMedical />
                            <h4>Clinical Information</h4>
                        </div>

                        <div className="medical-record-edit-card-body">

                            <div className="medical-record-edit-group">
                                <label>Symptoms *</label>
                                <textarea
                                    name="symptoms"
                                    value={formData.symptoms}
                                    onChange={handleChange}
                                    placeholder="Enter patient symptoms"
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="medical-record-edit-group">
                                <label>Diagnosis *</label>
                                <textarea
                                    name="diagnosis"
                                    value={formData.diagnosis}
                                    onChange={handleChange}
                                    placeholder="Enter doctor's diagnosis"
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="medical-record-edit-group">
                                <label>Treatment Plan *</label>
                                <textarea
                                    name="treatmentPlan"
                                    value={formData.treatmentPlan}
                                    onChange={handleChange}
                                    placeholder="Enter treatment plan"
                                    rows="3"
                                    required
                                />
                            </div>

                            <div className="medical-record-edit-group">
                                <label>Examination Notes</label>
                                <textarea
                                    name="examinationNotes"
                                    value={formData.examinationNotes}
                                    onChange={handleChange}
                                    placeholder="Enter additional examination notes"
                                    rows="3"
                                />
                            </div>

                        </div>
                    </div>

                    <div
                        className="medical-record-edit-actions"
                        style={getAnimationStyle(3)}
                    >
                        <Link
                            to={`/medical-records/${id}`}
                            className="medical-record-edit-cancel"
                        >
                            <FaTimes /> Cancel
                        </Link>

                        <button
                            type="submit"
                            className="medical-record-edit-submit"
                            disabled={submitting}
                        >
                            <FaSave />
                            {submitting ? 'Updating...' : 'Update Record'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default MedicalRecordEdit;
