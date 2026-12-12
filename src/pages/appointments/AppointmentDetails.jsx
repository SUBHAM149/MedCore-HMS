import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import {
    FaArrowLeft,
    FaCalendarCheck,
    FaCalendarAlt,
    FaClock,
    FaUser,
    FaUserMd,
    FaNotesMedical,
    FaCheckCircle,
    FaTimesCircle,
    FaEdit,
    FaSyncAlt,
    FaStethoscope,
    FaClipboardList
} from 'react-icons/fa';

import appointmentService from '../../services/appointmentService';

import '../../styles/appointmentDetails.css';

import {
    useAppointmentDetailsAnimation
} from '../../animations/appointmentDetailsAnimation';

function AppointmentDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [appointment, setAppointment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const { visible, getFieldStyle } =
        useAppointmentDetailsAnimation(loading);

    useEffect(() => {
        loadAppointment();
    }, [id]);

    const loadAppointment = async () => {
        try {
            setRefreshing(true);
            setError('');

            const response =
                await appointmentService.getAppointmentById(id);

            const data =
                response?.data?.data ??
                response?.data ??
                response;

            setAppointment(data);
        } catch (err) {
            console.error('Error loading appointment:', err);

            setError(
                err.response?.data?.message ||
                'Unable to load appointment details.'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const getPatientName = () => {
        if (appointment?.patientName) {
            return appointment.patientName;
        }

        const patient = appointment?.patient;

        if (patient) {
            return patient.fullName ||
                `${patient.firstName || ''} ${patient.lastName || ''}`.trim() ||
                `Patient #${patient.id}`;
        }

        return appointment?.patientId
            ? `Patient #${appointment.patientId}`
            : 'Not available';
    };

    const getDoctorName = () => {
        if (appointment?.doctorName) {
            return appointment.doctorName;
        }

        const doctor = appointment?.doctor;

        if (doctor) {
            return doctor.fullName ||
                `Dr. ${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() ||
                `Doctor #${doctor.id}`;
        }

        return appointment?.doctorId
            ? `Doctor #${appointment.doctorId}`
            : 'Not available';
    };

    const handleStatusUpdate = async (newStatus) => {
        if (appointment.status === newStatus) {
            setMessage(`Appointment is already ${newStatus}.`);
            return;
        }

        try {
            setUpdating(true);
            setError('');
            setMessage('');

            const response =
                await appointmentService.updateAppointmentStatus(
                    id,
                    newStatus
                );

            const updatedAppointment =
                response?.data?.data ??
                response?.data ??
                response;

            if (
                updatedAppointment &&
                typeof updatedAppointment === 'object' &&
                !Array.isArray(updatedAppointment)
            ) {
                setAppointment(updatedAppointment);
            } else {
                await loadAppointment();
            }

            setMessage(`Appointment status changed to ${newStatus}.`);
        } catch (err) {
            console.error('Status update failed:', err);

            setError(
                err.response?.data?.message ||
                'Unable to update appointment status.'
            );
        } finally {
            setUpdating(false);
        }
    };

    const getStatusClass = (status) => {
        if (status === 'COMPLETED') {
            return 'appointment-details-completed';
        }

        if (status === 'CANCELLED') {
            return 'appointment-details-cancelled';
        }

        return 'appointment-details-scheduled';
    };

    if (loading) {
        return (
            <div className="appointment-details-loading">
                <div className="appointment-details-loader">
                    <FaCalendarCheck />
                </div>

                <h4>Loading Appointment</h4>
                <p>Preparing appointment information...</p>
            </div>
        );
    }

    if (error && !appointment) {
        return (
            <div className="appointment-details-error-page">
                <div className="appointment-details-error">
                    {error}
                </div>

                <button
                    className="appointment-details-back-btn"
                    onClick={() => navigate('/appointments')}
                >
                    <FaArrowLeft /> Back to Appointments
                </button>
            </div>
        );
    }

    if (!appointment) return null;

    return (
        <div className={`appointment-details-page ${visible ? 'appointment-details-visible' : ''}`}>

            <div className="appointment-details-glow"></div>

            {/* HEADER */}
            <div className="appointment-details-header appointment-details-reveal">

                <div>
                    <span className="appointment-details-overline">
                        MEDCORE HMS / APPOINTMENT MANAGEMENT
                    </span>

                    <h2>
                        Appointment <span>Details</span>
                    </h2>

                    <p>
                        Review and manage appointment information.
                    </p>
                </div>

                <Link
                    to="/appointments"
                    className="appointment-details-back-btn"
                >
                    <FaArrowLeft /> Back to Appointments
                </Link>

            </div>

            {/* HERO CARD */}
            <div className="appointment-details-hero appointment-details-reveal">

                <div className="appointment-details-hero-icon">
                    <FaCalendarCheck />
                </div>

                <div className="appointment-details-hero-info">
                    <span>APPOINTMENT REFERENCE</span>

                    <h3>APT-{String(appointment.id).padStart(4, '0')}</h3>

                    <p>
                        Appointment ID: #{appointment.id}
                    </p>
                </div>

                <div className={`appointment-details-status ${getStatusClass(appointment.status)}`}>
                    {appointment.status || 'NOT AVAILABLE'}
                </div>

            </div>

            {/* ALERTS */}
            {error && (
                <div className="appointment-details-alert appointment-details-alert-error">
                    {error}
                </div>
            )}

            {message && (
                <div className="appointment-details-alert appointment-details-alert-success">
                    <FaCheckCircle /> {message}
                </div>
            )}

            {/* MAIN INFORMATION */}
            <div className="appointment-details-card appointment-details-reveal">

                <div className="appointment-details-card-heading">
                    <div className="appointment-details-section-icon">
                        <FaClipboardList />
                    </div>

                    <div>
                        <h4>Appointment Information</h4>
                        <p>Complete appointment details and records.</p>
                    </div>
                </div>

                <div className="appointment-details-grid">

                    <div
                        className="appointment-details-item"
                        style={getFieldStyle(0)}
                    >
                        <div className="appointment-details-item-icon">
                            <FaUser />
                        </div>

                        <div>
                            <span>Patient Name</span>
                            <h5>{getPatientName()}</h5>
                        </div>
                    </div>

                    <div
                        className="appointment-details-item"
                        style={getFieldStyle(1)}
                    >
                        <div className="appointment-details-item-icon doctor">
                            <FaUserMd />
                        </div>

                        <div>
                            <span>Doctor Name</span>
                            <h5>{getDoctorName()}</h5>
                        </div>
                    </div>

                    <div
                        className="appointment-details-item"
                        style={getFieldStyle(2)}
                    >
                        <div className="appointment-details-item-icon">
                            <FaCalendarAlt />
                        </div>

                        <div>
                            <span>Appointment Date</span>
                            <h5>{appointment.appointmentDate || 'Not available'}</h5>
                        </div>
                    </div>

                    <div
                        className="appointment-details-item"
                        style={getFieldStyle(3)}
                    >
                        <div className="appointment-details-item-icon">
                            <FaClock />
                        </div>

                        <div>
                            <span>Appointment Time</span>
                            <h5>{appointment.appointmentTime || 'Not available'}</h5>
                        </div>
                    </div>

                    <div
                        className="appointment-details-item"
                        style={getFieldStyle(4)}
                    >
                        <div className="appointment-details-item-icon">
                            <FaStethoscope />
                        </div>

                        <div>
                            <span>Reason</span>
                            <h5>{appointment.reason || 'Not available'}</h5>
                        </div>
                    </div>

                    <div
                        className="appointment-details-item"
                        style={getFieldStyle(5)}
                    >
                        <div className="appointment-details-item-icon">
                            <FaCalendarCheck />
                        </div>

                        <div>
                            <span>Current Status</span>
                            <h5>{appointment.status || 'Not available'}</h5>
                        </div>
                    </div>

                </div>

                {/* NOTES */}
                <div className="appointment-details-notes">
                    <div className="appointment-details-item-icon">
                        <FaNotesMedical />
                    </div>

                    <div>
                        <span>Additional Notes</span>
                        <p>
                            {appointment.notes || 'No notes available.'}
                        </p>
                    </div>
                </div>

            </div>

            {/* STATUS MANAGEMENT */}
            <div className="appointment-details-card appointment-details-reveal">

                <div className="appointment-details-card-heading">
                    <div className="appointment-details-section-icon">
                        <FaCheckCircle />
                    </div>

                    <div>
                        <h4>Manage Appointment Status</h4>
                        <p>Update the current appointment status.</p>
                    </div>
                </div>

                <div className="appointment-details-status-actions">

                    <button
                        className="appointment-status-btn scheduled"
                        disabled={updating}
                        onClick={() => handleStatusUpdate('SCHEDULED')}
                    >
                        <FaCalendarAlt />
                        Mark Scheduled
                    </button>

                    <button
                        className="appointment-status-btn completed"
                        disabled={updating}
                        onClick={() => handleStatusUpdate('COMPLETED')}
                    >
                        <FaCheckCircle />
                        Mark Completed
                    </button>

                    <button
                        className="appointment-status-btn cancelled"
                        disabled={updating}
                        onClick={() => handleStatusUpdate('CANCELLED')}
                    >
                        <FaTimesCircle />
                        Cancel Appointment
                    </button>

                </div>

                {updating && (
                    <div className="appointment-details-updating">
                        <span className="appointment-details-small-loader"></span>
                        Updating appointment status...
                    </div>
                )}

            </div>

            {/* FOOTER ACTIONS */}
            <div className="appointment-details-actions appointment-details-reveal">

                <Link
                    to={`/appointments/${id}/edit`}
                    className="appointment-details-edit-btn"
                >
                    <FaEdit /> Edit Appointment
                </Link>

                <button
                    className="appointment-details-refresh-btn"
                    onClick={loadAppointment}
                    disabled={refreshing}
                >
                    <FaSyncAlt className={refreshing ? 'spinning' : ''} />
                    {refreshing ? 'Refreshing...' : 'Refresh Details'}
                </button>

            </div>

            <div className="appointment-details-footer">
                MEDCORE HMS · APPOINTMENT MANAGEMENT SYSTEM
            </div>

        </div>
    );
}

export default AppointmentDetails;