
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import patientService from '../../services/patientService';
import '../../styles/patientRegistration.css';
import { usePatientRegistrationAnimation } from '../../animations/patientRegistrationAnimation';

function PatientRegistration() {
    const navigate = useNavigate();
    const visible = usePatientRegistrationAnimation();

    const initialFormData = {
        userId: '',
        patientCode: '',
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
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
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('info');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData(previousData => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setMessage('');

        if (!formData.userId || Number(formData.userId) <= 0) {
            setMessageType('warning');
            setMessage('Please enter a valid existing User ID.');
            return;
        }

        if (!formData.patientCode.trim()) {
            setMessageType('warning');
            setMessage('Please enter Patient Code.');
            return;
        }

        if (!formData.firstName.trim() || !formData.lastName.trim()) {
            setMessageType('warning');
            setMessage('Please enter patient first name and last name.');
            return;
        }

        if (!formData.email.trim()) {
            setMessageType('warning');
            setMessage('Please enter patient email.');
            return;
        }

        if (!formData.phoneNumber.trim()) {
            setMessageType('warning');
            setMessage('Please enter patient phone number.');
            return;
        }

        if (!formData.gender || !formData.bloodGroup) {
            setMessageType('warning');
            setMessage('Please select Gender and Blood Group.');
            return;
        }

        const patientData = {
            ...formData,
            userId: Number(formData.userId),
            patientCode: formData.patientCode.trim(),
            firstName: formData.firstName.trim(),
            lastName: formData.lastName.trim(),
            email: formData.email.trim(),
            phoneNumber: formData.phoneNumber.trim()
        };

        try {
            setLoading(true);

            await patientService.createPatient(patientData);

            setMessageType('success');
            setMessage('Patient registered successfully!');

            setFormData(initialFormData);

        } catch (error) {
            console.error('Patient registration error:', error);

            setMessageType('danger');
            setMessage(
                error.response?.data?.message ||
                error.response?.data?.error ||
                'Patient registration failed. Please check the entered details.'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setFormData(initialFormData);
        setMessage('');
    };

    return (
        <div className={`container-fluid patient-registration-page patient-registration-reveal ${visible ? 'visible' : ''}`}>

            {/* HEADER */}
            <div className="patient-registration-header mb-4">
                <h2>Register New Patient</h2>
                <p>
                    Enter individual patient details to register in MedCore HMS.
                </p>
            </div>

            {/* MESSAGE */}
            {message && (
                <div className={`alert alert-${messageType} patient-registration-message`}>
                    {message}
                </div>
            )}

            {/* REGISTRATION FORM */}
            <div className="card patient-registration-card">
                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        {/* PATIENT PERSONAL INFORMATION */}
                        <h5 className="patient-form-section-title">
                            Patient Personal Information
                        </h5>

                        <div className="row g-3">

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">First Name *</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    className="form-control patient-form-control"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    placeholder="Enter first name"
                                    required
                                />
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">Last Name *</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    className="form-control patient-form-control"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    placeholder="Enter last name"
                                    required
                                />
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control patient-form-control"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter patient email"
                                    required
                                />
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">Phone Number *</label>
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    className="form-control patient-form-control"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    placeholder="Enter patient phone number"
                                    required
                                />
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">User ID *</label>
                                <input
                                    type="number"
                                    name="userId"
                                    className="form-control patient-form-control"
                                    value={formData.userId}
                                    onChange={handleChange}
                                    placeholder="Enter existing account user ID"
                                    min="1"
                                    required
                                />
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">Patient Code *</label>
                                <input
                                    type="text"
                                    name="patientCode"
                                    className="form-control patient-form-control"
                                    value={formData.patientCode}
                                    onChange={handleChange}
                                    placeholder="Enter patient code"
                                    required
                                />
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">Date of Birth</label>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    className="form-control patient-form-control"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">Gender *</label>
                                <select
                                    name="gender"
                                    className="form-select patient-form-control"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select gender</option>
                                    <option value="MALE">Male</option>
                                    <option value="FEMALE">Female</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">Blood Group *</label>
                                <select
                                    name="bloodGroup"
                                    className="form-select patient-form-control"
                                    value={formData.bloodGroup}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select blood group</option>

                                    {[
                                        'A_POSITIVE',
                                        'A_NEGATIVE',
                                        'B_POSITIVE',
                                        'B_NEGATIVE',
                                        'AB_POSITIVE',
                                        'AB_NEGATIVE',
                                        'O_POSITIVE',
                                        'O_NEGATIVE'
                                    ].map(group => (
                                        <option key={group} value={group}>
                                            {group.replaceAll('_', ' ')}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </div>

                        {/* EMERGENCY INFORMATION */}
                        <h5 className="patient-form-section-title mt-4">
                            Emergency Information
                        </h5>

                        <div className="row g-3">

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">
                                    Emergency Contact Name
                                </label>
                                <input
                                    type="text"
                                    name="emergencyContactName"
                                    className="form-control patient-form-control"
                                    value={formData.emergencyContactName}
                                    onChange={handleChange}
                                    placeholder="Enter contact person's name"
                                />
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">
                                    Emergency Contact Number
                                </label>
                                <input
                                    type="tel"
                                    name="emergencyContact"
                                    className="form-control patient-form-control"
                                    value={formData.emergencyContact}
                                    onChange={handleChange}
                                    placeholder="Enter emergency phone number"
                                />
                            </div>

                            <div className="col-md-12 patient-form-group">
                                <label className="form-label">Address</label>
                                <textarea
                                    name="address"
                                    className="form-control patient-form-control"
                                    rows="2"
                                    value={formData.address}
                                    onChange={handleChange}
                                    placeholder="Enter patient address"
                                />
                            </div>

                        </div>

                        {/* MEDICAL INFORMATION */}
                        <h5 className="patient-form-section-title mt-4">
                            Medical Information
                        </h5>

                        <div className="row g-3">

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">Allergies</label>
                                <textarea
                                    name="allergies"
                                    className="form-control patient-form-control"
                                    rows="3"
                                    value={formData.allergies}
                                    onChange={handleChange}
                                    placeholder="Enter allergies or write None"
                                />
                            </div>

                            <div className="col-md-6 patient-form-group">
                                <label className="form-label">Medical History</label>
                                <textarea
                                    name="medicalHistory"
                                    className="form-control patient-form-control"
                                    rows="3"
                                    value={formData.medicalHistory}
                                    onChange={handleChange}
                                    placeholder="Enter medical history"
                                />
                            </div>

                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="patient-form-actions">

                            <button
                                type="submit"
                                className="patient-submit-btn"
                                disabled={loading}
                            >
                                {loading ? 'Registering...' : 'Register Patient'}
                            </button>

                            <button
                                type="button"
                                className="patient-clear-btn"
                                onClick={handleClear}
                                disabled={loading}
                            >
                                Clear
                            </button>

                            <button
                                type="button"
                                className="patient-clear-btn"
                                onClick={() => navigate('/patients')}
                                disabled={loading}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default PatientRegistration;
