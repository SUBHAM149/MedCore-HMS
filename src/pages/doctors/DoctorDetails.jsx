
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import doctorService from '../../services/doctorService';
import '../../styles/doctorDetails.css';
import { useDoctorDetailsAnimation } from '../../animations/doctorDetailsAnimation';

const DetailItem = ({ label, value }) => (
    <div className="col-md-6 col-xl-4 mb-3">
        <div className="doctor-detail-item h-100">
            <span className="doctor-detail-label">{label}</span>
            <strong className="doctor-detail-value">
                {value ?? 'Not available'}
            </strong>
        </div>
    </div>
);

const DoctorDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const visible = useDoctorDetailsAnimation(loading);

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await doctorService.getDoctorById(id);
                const doctorData = response?.data ?? response;

                setDoctor(doctorData);

            } catch (err) {
                console.error('Error fetching doctor:', err);

                setError(
                    err.response?.data?.message ||
                    'Unable to load doctor details. Please try again.'
                );

            } finally {
                setLoading(false);
            }
        };

        fetchDoctor();
    }, [id]);

    if (loading) {
        return (
            <div className="doctor-details-loading">
                <div className="doctor-details-spinner"></div>
                <h5>Loading Doctor Profile...</h5>
                <p>Preparing doctor information</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="doctor-details-page">
                <div className="doctor-details-alert">
                    {error}
                </div>

                <button
                    className="doctor-details-back mt-3"
                    onClick={() => navigate('/doctors')}
                >
                    Back to Doctors
                </button>
            </div>
        );
    }

    if (!doctor) {
        return (
            <div className="doctor-details-page">
                <div className="doctor-details-alert doctor-details-warning">
                    Doctor information not found.
                </div>

                <button
                    className="doctor-details-back mt-3"
                    onClick={() => navigate('/doctors')}
                >
                    Back to Doctors
                </button>
            </div>
        );
    }

    const fullName =
        doctor.fullName ||
        `${doctor.firstName || ''} ${doctor.lastName || ''}`.trim();

    const initials = `${doctor.firstName?.charAt(0) || ''}${doctor.lastName?.charAt(0) || ''}` || 'DR';

    const formatDate = (value) => {
        if (!value) return 'Not available';

        const date = new Date(value);

        return Number.isNaN(date.getTime())
            ? value
            : date.toLocaleString();
    };

    return (
        <div className={`doctor-details-page ${visible ? 'visible' : ''}`}>

            {/* PAGE HEADER */}
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                <div className="doctor-details-heading">
                    <h2>Doctor Profile</h2>
                    <p className="mb-0">
                        Complete doctor information and professional profile
                    </p>
                </div>

                <button
                    className="doctor-details-back"
                    onClick={() => navigate('/doctors')}
                >
                    ← Back to Doctors
                </button>

            </div>

            {/* DOCTOR HERO */}
            <div className="doctor-details-hero mb-4">

                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">

                    <div className="d-flex align-items-center gap-3">

                        <div className="doctor-details-avatar">
                            {initials}
                        </div>

                        <div>
                            <h3 className="mb-2">{fullName || 'Doctor'}</h3>

                            <div className="doctor-details-code">
                                {doctor.doctorCode || 'DOCTOR'}
                            </div>

                            <p className="mb-0 mt-2">
                                {doctor.specialization || 'Specialization not available'}
                            </p>
                        </div>

                    </div>

                    <span className={`doctor-details-status ${
                        doctor.isActive ? 'active' : 'inactive'
                    }`}>
                        {doctor.isActive ? '● ACTIVE' : '● INACTIVE'}
                    </span>

                </div>

            </div>

            {/* PERSONAL INFORMATION */}
            <div className="doctor-info-card mb-4">

                <div className="doctor-info-card-header">
                    <h5>01. Personal Information</h5>
                </div>

                <div className="doctor-info-card-body">
                    <div className="row">

                        <DetailItem label="Doctor ID" value={doctor.id} />
                        <DetailItem label="Doctor Code" value={doctor.doctorCode} />
                        <DetailItem label="First Name" value={doctor.firstName} />
                        <DetailItem label="Last Name" value={doctor.lastName} />
                        <DetailItem label="Email Address" value={doctor.email} />
                        <DetailItem label="Phone Number" value={doctor.phoneNumber} />
                        <DetailItem label="Gender" value={doctor.gender} />

                    </div>
                </div>

            </div>

            {/* PROFESSIONAL INFORMATION */}
            <div className="doctor-info-card mb-4">

                <div className="doctor-info-card-header">
                    <h5>02. Professional Information</h5>
                </div>

                <div className="doctor-info-card-body">
                    <div className="row">

                        <DetailItem
                            label="Qualification"
                            value={doctor.qualification}
                        />

                        <DetailItem
                            label="Specialization"
                            value={doctor.specialization}
                        />

                        <DetailItem
                            label="Years of Experience"
                            value={
                                doctor.yearsOfExperience != null
                                    ? `${doctor.yearsOfExperience} years`
                                    : null
                            }
                        />

                        <DetailItem
                            label="Consultation Fee"
                            value={
                                doctor.consultationFee != null
                                    ? `₹${doctor.consultationFee}`
                                    : null
                            }
                        />

                    </div>
                </div>

            </div>

            {/* HOSPITAL INFORMATION */}
            <div className="doctor-info-card mb-4">

                <div className="doctor-info-card-header">
                    <h5>03. Hospital Information</h5>
                </div>

                <div className="doctor-info-card-body">
                    <div className="row">

                        <DetailItem
                            label="Hospital ID"
                            value={doctor.hospitalId}
                        />

                        <DetailItem
                            label="Hospital Name"
                            value={doctor.hospitalName}
                        />

                        <DetailItem
                            label="Department ID"
                            value={doctor.departmentId}
                        />

                        <DetailItem
                            label="Department Name"
                            value={doctor.departmentName}
                        />

                    </div>
                </div>

            </div>

            {/* RECORD INFORMATION */}
            <div className="doctor-info-card mb-4">

                <div className="doctor-info-card-header">
                    <h5>04. Record Information</h5>
                </div>

                <div className="doctor-info-card-body">
                    <div className="row">

                        <DetailItem
                            label="Created At"
                            value={formatDate(doctor.createdAt)}
                        />

                        <DetailItem
                            label="Updated At"
                            value={formatDate(doctor.updatedAt)}
                        />

                    </div>
                </div>

            </div>

            {/* ACTION */}
            <div className="doctor-details-footer">
                <button
                    className="doctor-details-edit"
                    onClick={() => navigate(`/doctors/${id}/edit`)}
                >
                    ✎ Edit Doctor
                </button>
            </div>

        </div>
    );
};

export default DoctorDetails;
