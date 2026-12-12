
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    FaArrowLeft,
    FaUserMd,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaVenusMars,
    FaGraduationCap,
    FaStethoscope,
    FaBriefcase,
    FaMoneyBillWave,
    FaHospital,
    FaBuilding,
    FaSave,
    FaCheckCircle,
    FaIdBadge
} from 'react-icons/fa';

import doctorService from '../../services/doctorService';

import '../../styles/doctorRegistration.css';

import {
    useDoctorRegistrationAnimation
} from '../../animations/doctorRegistrationAnimation';

const DoctorRegistration = () => {
    const navigate = useNavigate();
    const visible = useDoctorRegistrationAnimation();

    const [formData, setFormData] = useState({
        doctorCode: '',
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        gender: '',
        qualification: '',
        specialization: '',
        yearsOfExperience: '',
        consultationFee: '',
        hospitalId: '1',
        departmentId: '1'
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const specializations = [
        'CARDIOLOGIST',
        'NEUROLOGIST',
        'DERMATOLOGIST',
        'ORTHOPEDIC',
        'PEDIATRICIAN',
        'GYNECOLOGIST',
        'DENTIST',
        'OPHTHALMOLOGIST',
        'PSYCHIATRIST',
        'GENERAL_PHYSICIAN',
        'RADIOLOGIST',
        'ONCOLOGIST',
        'UROLOGIST',
        'ENT_SPECIALIST',
        'SURGEON',
        'ANESTHESIOLOGIST',
        'GASTROENTEROLOGIST',
        'NEPHROLOGIST',
        'PULMONOLOGIST',
        'ENDOCRINOLOGIST'
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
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

        try {
            setLoading(true);

            const doctorData = {
                doctorCode: formData.doctorCode.trim(),
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                email: formData.email.trim(),
                phoneNumber: formData.phoneNumber.trim(),
                gender: formData.gender,
                qualification: formData.qualification.trim(),
                specialization: formData.specialization,
                yearsOfExperience: Number(formData.yearsOfExperience),
                consultationFee: Number(formData.consultationFee),
                hospitalId: Number(formData.hospitalId),
                departmentId: Number(formData.departmentId)
            };

            await doctorService.createDoctor(doctorData);

            setSuccess('Doctor registered successfully!');

            setTimeout(() => {
                navigate('/doctors');
            }, 1200);

        } catch (err) {
            console.error('Doctor registration error:', err);

            const responseData = err.response?.data;

            setError(
                responseData?.message ||
                responseData?.error ||
                'Unable to register doctor. Please check the entered details.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`doctor-registration-page ${visible ? 'visible' : ''}`}>

            <div className="doctor-registration-glow"></div>

            {/* HEADER */}
            <div className="doctor-registration-header">

                <div>
                    <span className="doctor-registration-overline">
                        MEDCORE HMS / DOCTOR MANAGEMENT
                    </span>

                    <h2>
                        Doctor <span>Registration</span>
                    </h2>

                    <p>
                        Register a new medical professional in MedCore HMS.
                    </p>
                </div>

                <button
                    type="button"
                    className="doctor-registration-back"
                    onClick={() => navigate('/doctors')}
                >
                    <FaArrowLeft /> Back to Doctors
                </button>

            </div>

            {/* HERO */}
            <div className="doctor-registration-hero">

                <div className="doctor-registration-hero-icon">
                    <FaUserMd />
                </div>

                <div>
                    <span>NEW DOCTOR PROFILE</span>
                    <h3>Create Doctor Profile</h3>
                    <p>Enter personal, professional and hospital information.</p>
                </div>

                <div className="doctor-registration-hero-badge">
                    <FaCheckCircle /> New Registration
                </div>

            </div>

            {/* ALERTS */}
            {error && (
                <div className="doctor-registration-alert error">
                    {error}
                </div>
            )}

            {success && (
                <div className="doctor-registration-alert success">
                    <FaCheckCircle /> {success}
                </div>
            )}

            <form onSubmit={handleSubmit}>

                {/* PERSONAL INFORMATION */}
                <div className="card doctor-registration-card">

                    <div className="doctor-registration-card-header">
                        <div className="doctor-registration-section-icon">
                            <FaUser />
                        </div>

                        <div>
                            <h5>Personal Information</h5>
                            <p>Enter the doctor's basic details.</p>
                        </div>
                    </div>

                    <div className="doctor-registration-card-body">

                        <div className="doctor-registration-grid">

                            <div className="doctor-registration-field">
                                <label><FaIdBadge /> Doctor Code *</label>
                                <input
                                    type="text"
                                    name="doctorCode"
                                    placeholder="DOC-1002"
                                    value={formData.doctorCode}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="doctor-registration-field">
                                <label><FaUser /> First Name *</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="doctor-registration-field">
                                <label><FaUser /> Last Name *</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="doctor-registration-field">
                                <label><FaEnvelope /> Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="doctor-registration-field">
                                <label><FaPhone /> Phone Number *</label>
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    minLength="10"
                                    maxLength="15"
                                    pattern="[0-9]{10,15}"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="doctor-registration-field">
                                <label><FaVenusMars /> Gender *</label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Gender</option>
                                    <option value="MALE">Male</option>
                                    <option value="FEMALE">Female</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>

                        </div>
                    </div>
                </div>

                {/* PROFESSIONAL INFORMATION */}
                <div className="card doctor-registration-card">

                    <div className="doctor-registration-card-header">
                        <div className="doctor-registration-section-icon">
                            <FaGraduationCap />
                        </div>

                        <div>
                            <h5>Professional Information</h5>
                            <p>Enter qualification and medical expertise.</p>
                        </div>
                    </div>

                    <div className="doctor-registration-card-body">

                        <div className="doctor-registration-grid">

                            <div className="doctor-registration-field">
                                <label><FaGraduationCap /> Qualification *</label>
                                <input
                                    type="text"
                                    name="qualification"
                                    placeholder="Example: MBBS, MD"
                                    value={formData.qualification}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="doctor-registration-field">
                                <label><FaStethoscope /> Specialization *</label>
                                <select
                                    name="specialization"
                                    value={formData.specialization}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Specialization</option>

                                    {specializations.map(item => (
                                        <option key={item} value={item}>
                                            {item.replaceAll('_', ' ')}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="doctor-registration-field">
                                <label><FaBriefcase /> Years of Experience *</label>
                                <input
                                    type="number"
                                    name="yearsOfExperience"
                                    min="0"
                                    placeholder="Example: 5"
                                    value={formData.yearsOfExperience}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="doctor-registration-field">
                                <label><FaMoneyBillWave /> Consultation Fee (₹) *</label>
                                <input
                                    type="number"
                                    name="consultationFee"
                                    min="0"
                                    step="0.01"
                                    placeholder="Example: 1000"
                                    value={formData.consultationFee}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>
                    </div>
                </div>

                {/* HOSPITAL INFORMATION */}
                <div className="card doctor-registration-card">

                    <div className="doctor-registration-card-header">
                        <div className="doctor-registration-section-icon">
                            <FaHospital />
                        </div>

                        <div>
                            <h5>Hospital Information</h5>
                            <p>Assign the doctor to a hospital and department.</p>
                        </div>
                    </div>

                    <div className="doctor-registration-card-body">

                        <div className="doctor-registration-grid">

                            <div className="doctor-registration-field">
                                <label><FaHospital /> Hospital ID *</label>
                                <input
                                    type="number"
                                    name="hospitalId"
                                    min="1"
                                    value={formData.hospitalId}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="doctor-registration-field">
                                <label><FaBuilding /> Department ID *</label>
                                <input
                                    type="number"
                                    name="departmentId"
                                    min="1"
                                    value={formData.departmentId}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="doctor-registration-note">
                            Default IDs are set to Hospital 1 and Department 1.
                            Change them if you are registering the doctor elsewhere.
                        </div>

                    </div>
                </div>

                {/* ACTIONS */}
                <div className="doctor-registration-actions">

                    <button
                        type="submit"
                        className="doctor-registration-submit"
                        disabled={loading}
                    >
                        <FaSave />
                        {loading ? 'Registering Doctor...' : 'Register Doctor'}
                    </button>

                    <button
                        type="button"
                        className="doctor-registration-cancel"
                        onClick={() => navigate('/doctors')}
                    >
                        Cancel
                    </button>

                </div>

            </form>

            <div className="doctor-registration-footer">
                MEDCORE HMS · DOCTOR MANAGEMENT SYSTEM
            </div>

        </div>
    );
};

export default DoctorRegistration;
