
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import doctorService from '../../services/doctorService';
import '../../styles/doctorEdit.css';
import { useDoctorEditAnimation } from '../../animations/doctorEditAnimation';

const DoctorEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();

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
        hospitalId: '',
        departmentId: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const visible = useDoctorEditAnimation(loading);

    const specializations = [
        'CARDIOLOGIST', 'NEUROLOGIST', 'DERMATOLOGIST',
        'ORTHOPEDIC', 'PEDIATRICIAN', 'GYNECOLOGIST',
        'DENTIST', 'OPHTHALMOLOGIST', 'PSYCHIATRIST',
        'GENERAL_PHYSICIAN', 'RADIOLOGIST', 'ONCOLOGIST',
        'UROLOGIST', 'ENT_SPECIALIST', 'SURGEON',
        'ANESTHESIOLOGIST', 'GASTROENTEROLOGIST',
        'NEPHROLOGIST', 'PULMONOLOGIST', 'ENDOCRINOLOGIST'
    ];

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await doctorService.getDoctorById(id);
                const doctor = response?.data ?? response;

                setFormData({
                    doctorCode: doctor.doctorCode ?? '',
                    firstName: doctor.firstName ?? '',
                    lastName: doctor.lastName ?? '',
                    email: doctor.email ?? '',
                    phoneNumber: doctor.phoneNumber ?? '',
                    gender: doctor.gender ?? '',
                    qualification: doctor.qualification ?? '',
                    specialization: doctor.specialization ?? '',
                    yearsOfExperience: doctor.yearsOfExperience ?? '',
                    consultationFee: doctor.consultationFee ?? '',
                    hospitalId: doctor.hospitalId ?? '',
                    departmentId: doctor.departmentId ?? ''
                });

            } catch (err) {
                console.error('Error fetching doctor:', err);

                setError(
                    err.response?.data?.message ||
                    'Unable to load doctor information.'
                );

            } finally {
                setLoading(false);
            }
        };

        fetchDoctor();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        try {
            setSaving(true);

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

            await doctorService.updateDoctor(id, doctorData);

            setSuccess('Doctor updated successfully!');

            setTimeout(() => {
                navigate(`/doctors/${id}`);
            }, 1200);

        } catch (err) {
            console.error('Error updating doctor:', err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Unable to update doctor. Please check your details.'
            );

        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="doctor-edit-loading">
                <div className="doctor-edit-spinner"></div>
                <h5>Loading Doctor Information...</h5>
                <p>Preparing your editing workspace</p>
            </div>
        );
    }

    if (error && !formData.doctorCode) {
        return (
            <div className="doctor-edit-page">
                <div className="doctor-edit-alert error">{error}</div>

                <button
                    className="doctor-edit-back mt-3"
                    onClick={() => navigate('/doctors')}
                >
                    Back to Doctors
                </button>
            </div>
        );
    }

    const inputField = (label, name, type = 'text', options = {}) => (
        <div className="col-md-6">
            <label className="form-label">{label} *</label>

            {options.values ? (
                <select
                    name={name}
                    className="form-select"
                    value={formData[name]}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select {label}</option>

                    {options.values.map(item => (
                        <option key={item} value={item}>
                            {item.replaceAll('_', ' ')}
                        </option>
                    ))}
                </select>
            ) : (
                <input
                    type={type}
                    name={name}
                    className="form-control"
                    value={formData[name]}
                    onChange={handleChange}
                    required
                    min={options.min}
                    step={options.step}
                    pattern={options.pattern}
                />
            )}
        </div>
    );

    return (
        <div className={`doctor-edit-page ${visible ? 'visible' : ''}`}>

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                <div className="doctor-edit-heading">
                    <h2>Edit Doctor Profile</h2>
                    <p className="mb-0">
                        Update personal, professional and hospital information.
                    </p>
                </div>

                <button
                    type="button"
                    className="doctor-edit-back"
                    onClick={() => navigate(`/doctors/${id}`)}
                >
                    ← Back to Details
                </button>

            </div>

            {error && (
                <div className="doctor-edit-alert error mb-3">
                    {error}
                </div>
            )}

            {success && (
                <div className="doctor-edit-alert success mb-3">
                    ✓ {success}
                </div>
            )}

            <form onSubmit={handleSubmit}>

                {/* PERSONAL INFORMATION */}
                <div className="doctor-edit-card mb-4">

                    <div className="doctor-edit-card-header">
                        <h5>01. Personal Information</h5>
                    </div>

                    <div className="doctor-edit-card-body">
                        <div className="row g-4">

                            {inputField('Doctor Code', 'doctorCode')}
                            {inputField('First Name', 'firstName')}
                            {inputField('Last Name', 'lastName')}

                            {inputField('Email Address', 'email', 'email')}

                            {inputField('Phone Number', 'phoneNumber', 'tel', {
                                pattern: '[0-9]{10,15}'
                            })}

                            {inputField('Gender', 'gender', 'text', {
                                values: ['MALE', 'FEMALE', 'OTHER']
                            })}

                        </div>
                    </div>

                </div>

                {/* PROFESSIONAL INFORMATION */}
                <div className="doctor-edit-card mb-4">

                    <div className="doctor-edit-card-header">
                        <h5>02. Professional Information</h5>
                    </div>

                    <div className="doctor-edit-card-body">
                        <div className="row g-4">

                            {inputField('Qualification', 'qualification')}

                            {inputField('Specialization', 'specialization', 'text', {
                                values: specializations
                            })}

                            {inputField(
                                'Years of Experience',
                                'yearsOfExperience',
                                'number',
                                { min: '0' }
                            )}

                            {inputField(
                                'Consultation Fee (₹)',
                                'consultationFee',
                                'number',
                                { min: '0', step: '0.01' }
                            )}

                        </div>
                    </div>

                </div>

                {/* HOSPITAL INFORMATION */}
                <div className="doctor-edit-card mb-4">

                    <div className="doctor-edit-card-header">
                        <h5>03. Hospital Information</h5>
                    </div>

                    <div className="doctor-edit-card-body">
                        <div className="row g-4">

                            {inputField(
                                'Hospital ID',
                                'hospitalId',
                                'number',
                                { min: '1' }
                            )}

                            {inputField(
                                'Department ID',
                                'departmentId',
                                'number',
                                { min: '1' }
                            )}

                        </div>
                    </div>

                </div>

                {/* ACTIONS */}
                <div className="doctor-edit-actions">

                    <button
                        type="submit"
                        className="doctor-edit-submit"
                        disabled={saving}
                    >
                        {saving ? 'Updating...' : '✓ Update Doctor'}
                    </button>

                    <button
                        type="button"
                        className="doctor-edit-cancel"
                        onClick={() => navigate(`/doctors/${id}`)}
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>
    );
};

export default DoctorEdit;
