
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import patientService from '../../services/patientService';
import '../../styles/patientEdit.css';
import { usePatientEditAnimation } from '../../animations/patientEditAnimation';

function PatientEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const visible = usePatientEditAnimation();

    const initialFormData = {
        userId: '',
        patientCode: '',
        dateOfBirth: '',
        gender: '',
        bloodGroup: '',
        address: '',
        emergencyContact: '',
        emergencyContactName: '',
        allergies: '',
        medicalHistory: ''
    };

    const [formData, setFormData] = useState(initialFormData);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Load existing patient details
    useEffect(() => {
        const fetchPatient = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await patientService.getPatientById(id);
                const patient = response?.data ?? response;

                setFormData({
                    userId: patient.userId ?? patient.user?.id ?? '',
                    patientCode: patient.patientCode ?? '',
                    dateOfBirth: patient.dateOfBirth
                        ? String(patient.dateOfBirth).substring(0, 10)
                        : '',
                    gender: patient.gender ?? '',
                    bloodGroup: patient.bloodGroup ?? '',
                    address: patient.address ?? '',
                    emergencyContact: patient.emergencyContact ?? '',
                    emergencyContactName: patient.emergencyContactName ?? '',
                    allergies: patient.allergies ?? '',
                    medicalHistory: patient.medicalHistory ?? ''
                });

            } catch (err) {
                console.error('Fetch patient error:', err);

                setError(
                    err.response?.data?.message ||
                    'Unable to load patient details.'
                );

            } finally {
                setLoading(false);
            }
        };

        fetchPatient();
    }, [id]);

    // Handle input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Update patient
    const handleSubmit = async (event) => {
        event.preventDefault();

        setError('');
        setMessage('');

        const patientData = {
            ...formData,
            userId: formData.userId
                ? Number(formData.userId)
                : null
        };

        try {
            setSaving(true);

            await patientService.updatePatient(id, patientData);

            setMessage('Patient details updated successfully!');

            setTimeout(() => {
                navigate(`/patients/${id}`);
            }, 1000);

        } catch (err) {
            console.error('Update patient error:', err);

            setError(
                err.response?.data?.message ||
                'Patient update failed. Please try again.'
            );

        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="patient-edit-loading">
                <div className="spinner-border text-primary" />
                <p className="mt-2">Loading patient details...</p>
            </div>
        );
    }

    if (error && !formData.patientCode && !formData.userId) {
        return (
            <div className="container mt-4">
                <div className="alert alert-danger">
                    {error}
                </div>

                <Link to="/patients" className="btn btn-primary">
                    Back to Patients
                </Link>
            </div>
        );
    }

    return (
        <div className={`container-fluid patient-edit-page patient-edit-reveal ${visible ? 'visible' : ''}`}>

            {/* HEADER */}
            <div className="patient-edit-header mb-4">

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                    <div>
                        <h2>Edit Patient</h2>

                        <p className="mb-0">
                            Update patient information in MedCore HMS.
                        </p>
                    </div>

                    <Link
                        to={`/patients/${id}`}
                        className="btn btn-outline-primary patient-edit-cancel-btn"
                    >
                        Back to Patient Details
                    </Link>

                </div>

            </div>

            {/* MESSAGES */}
            {message && (
                <div className="alert alert-success patient-edit-alert">
                    {message}
                </div>
            )}

            {error && (
                <div className="alert alert-danger patient-edit-alert">
                    {error}
                </div>
            )}

            {/* EDIT FORM */}
            <div className="card patient-edit-card">

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <h5 className="patient-edit-section-title">
                            Patient Information
                        </h5>

                        <div className="row g-3">

                            {/* USER ID */}
                            <div className="col-md-6 patient-edit-group">
                                <label className="form-label">User ID</label>

                                <input
                                    type="number"
                                    name="userId"
                                    className="form-control patient-edit-control"
                                    value={formData.userId}
                                    onChange={handleChange}
                                    placeholder="Enter existing user ID"
                                />
                            </div>

                            {/* PATIENT CODE */}
                            <div className="col-md-6 patient-edit-group">
                                <label className="form-label">Patient Code</label>

                                <input
                                    type="text"
                                    name="patientCode"
                                    className="form-control patient-edit-control"
                                    value={formData.patientCode}
                                    onChange={handleChange}
                                    placeholder="Enter patient code"
                                />
                            </div>

                            {/* DATE OF BIRTH */}
                            <div className="col-md-6 patient-edit-group">
                                <label className="form-label">Date of Birth</label>

                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    className="form-control patient-edit-control"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* GENDER */}
                            <div className="col-md-6 patient-edit-group">
                                <label className="form-label">Gender</label>

                                <select
                                    name="gender"
                                    className="form-select patient-edit-control"
                                    value={formData.gender}
                                    onChange={handleChange}
                                >
                                    <option value="">Select gender</option>
                                    <option value="MALE">Male</option>
                                    <option value="FEMALE">Female</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>

                            {/* BLOOD GROUP */}
                            <div className="col-md-6 patient-edit-group">
                                <label className="form-label">Blood Group</label>

                                <select
                                    name="bloodGroup"
                                    className="form-select patient-edit-control"
                                    value={formData.bloodGroup}
                                    onChange={handleChange}
                                >
                                    <option value="">Select blood group</option>

                                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(
                                        (group) => (
                                            <option key={group} value={group}>
                                                {group}
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>

                            {/* EMERGENCY CONTACT NAME */}
                            <div className="col-md-6 patient-edit-group">
                                <label className="form-label">
                                    Emergency Contact Name
                                </label>

                                <input
                                    type="text"
                                    name="emergencyContactName"
                                    className="form-control patient-edit-control"
                                    value={formData.emergencyContactName}
                                    onChange={handleChange}
                                    placeholder="Enter contact person's name"
                                />
                            </div>

                            {/* EMERGENCY CONTACT */}
                            <div className="col-md-6 patient-edit-group">
                                <label className="form-label">
                                    Emergency Contact Number
                                </label>

                                <input
                                    type="tel"
                                    name="emergencyContact"
                                    className="form-control patient-edit-control"
                                    value={formData.emergencyContact}
                                    onChange={handleChange}
                                    placeholder="Enter emergency phone number"
                                />
                            </div>

                            {/* ADDRESS */}
                            <div className="col-md-12 patient-edit-group">
                                <label className="form-label">Address</label>

                                <textarea
                                    name="address"
                                    className="form-control patient-edit-control"
                                    rows="2"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter patient address"
                                />
                            </div>

                            {/* ALLERGIES */}
                            <div className="col-md-6 patient-edit-group">
                                <label className="form-label">Allergies</label>

                                <textarea
                                    name="allergies"
                                    className="form-control patient-edit-control"
                                    rows="3"
                                    value={formData.allergies}
                                    onChange={handleChange}
                                    placeholder="Enter allergies or write None"
                                />
                            </div>

                            {/* MEDICAL HISTORY */}
                            <div className="col-md-6 patient-edit-group">
                                <label className="form-label">Medical History</label>

                                <textarea
                                    name="medicalHistory"
                                    className="form-control patient-edit-control"
                                    rows="3"
                                    value={formData.medicalHistory}
                                    onChange={handleChange}
                                    placeholder="Enter medical history"
                                />
                            </div>

                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="patient-edit-actions">

                            <button
                                type="submit"
                                className="patient-edit-update-btn"
                                disabled={saving}
                            >
                                {saving ? 'Saving Changes...' : 'Update Patient'}
                            </button>

                            <Link
                                to={`/patients/${id}`}
                                className="btn btn-outline-secondary patient-edit-cancel-btn"
                            >
                                Cancel
                            </Link>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default PatientEdit;
