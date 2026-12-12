import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    FaArrowLeft,
    FaCalendarCheck,
    FaUser,
    FaUserMd,
    FaCalendarAlt,
    FaClock,
    FaNotesMedical,
    FaSave,
    FaStethoscope,
    FaCheckCircle,
    FaPlusCircle
} from 'react-icons/fa';

import appointmentService from '../../services/appointmentService';
import patientService from '../../services/patientService';
import doctorService from '../../services/doctorService';

import '../../styles/appointmentBooking.css';

import {
    useAppointmentBookingAnimation
} from '../../animations/appointmentBookingAnimation';

const AppointmentBooking = () => {
    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [formData, setFormData] = useState({
        patientId: '',
        doctorId: '',
        appointmentDate: '',
        appointmentTime: '',
        reason: '',
        notes: '',
        status: 'SCHEDULED'
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const { visible, getFieldStyle } =
        useAppointmentBookingAnimation(fetching);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setFetching(true);
                setError('');

                const [patientResponse, doctorResponse] =
                    await Promise.all([
                        patientService.getAllPatients(),
                        doctorService.getAllDoctors()
                    ]);

                const patientData =
                    patientResponse?.data?.data ??
                    patientResponse?.data ??
                    patientResponse;

                const doctorData =
                    doctorResponse?.data?.data ??
                    doctorResponse?.data ??
                    doctorResponse;

                setPatients(Array.isArray(patientData) ? patientData : []);
                setDoctors(Array.isArray(doctorData) ? doctorData : []);

            } catch (err) {
                console.error('Error loading patients and doctors:', err);

                setError(
                    err.response?.data?.message ||
                    'Unable to load patients and doctors.'
                );
            } finally {
                setFetching(false);
            }
        };

        fetchData();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));

        setError('');
        setSuccess('');
    };

    const selectedPatient = patients.find(
        patient => String(patient.id) === String(formData.patientId)
    );

    const selectedDoctor = doctors.find(
        doctor => String(doctor.id) === String(formData.doctorId)
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        try {
            setLoading(true);

            const appointmentData = {
                patientId: Number(formData.patientId),
                doctorId: Number(formData.doctorId),
                appointmentDate: formData.appointmentDate,
                appointmentTime: formData.appointmentTime,
                reason: formData.reason.trim(),
                notes: formData.notes.trim(),
                status: formData.status
            };

            await appointmentService.createAppointment(appointmentData);

            setSuccess('Appointment booked successfully!');

            setTimeout(() => {
                navigate('/appointments');
            }, 1200);

        } catch (err) {
            console.error('Appointment booking error:', err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Unable to book appointment. Please check your details.'
            );
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="appointment-booking-loading">
                <div className="appointment-booking-loader">
                    <FaCalendarCheck />
                </div>

                <h4>Preparing Appointment Booking</h4>
                <p>Loading patients and doctors...</p>
            </div>
        );
    }

    return (
        <div className={`appointment-booking-page ${visible ? 'appointment-booking-visible' : ''}`}>

            <div className="appointment-booking-glow"></div>

            {/* HEADER */}
            <div className="appointment-booking-header appointment-booking-reveal">

                <div>
                    <span className="appointment-booking-overline">
                        MEDCORE HMS / APPOINTMENT MANAGEMENT
                    </span>

                    <h2>
                        Book <span>Appointment</span>
                    </h2>

                    <p>
                        Schedule a new patient appointment with a doctor.
                    </p>
                </div>

                <button
                    type="button"
                    className="appointment-booking-back"
                    onClick={() => navigate('/appointments')}
                >
                    <FaArrowLeft /> Back to Appointments
                </button>

            </div>

            {/* HERO */}
            <div className="appointment-booking-hero appointment-booking-reveal">

                <div className="appointment-booking-hero-icon">
                    <FaCalendarCheck />
                </div>

                <div>
                    <span>NEW APPOINTMENT</span>
                    <h3>Create Appointment</h3>
                    <p>Complete the information below to schedule a visit.</p>
                </div>

                <div className="appointment-booking-hero-badge">
                    <FaPlusCircle /> New Record
                </div>

            </div>

            <form
                onSubmit={handleSubmit}
                className="appointment-booking-form appointment-booking-reveal"
            >

                {/* ALERTS */}
                {error && (
                    <div className="appointment-booking-alert error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="appointment-booking-alert success">
                        <FaCheckCircle /> {success}
                    </div>
                )}

                {/* PATIENT AND DOCTOR */}
                <div className="appointment-booking-form-heading">
                    <div className="appointment-booking-section-icon">
                        <FaUser />
                    </div>

                    <div>
                        <h4>Patient & Doctor Information</h4>
                        <p>Select the patient and doctor for this appointment.</p>
                    </div>
                </div>

                <div className="appointment-booking-grid">

                    <div
                        className="appointment-booking-field"
                        style={getFieldStyle(0)}
                    >
                        <label><FaUser /> Select Patient *</label>

                        <select
                            name="patientId"
                            value={formData.patientId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Choose Patient</option>

                            {patients.map(patient => (
                                <option key={patient.id} value={patient.id}>
                                    {patient.fullName ||
                                        `${patient.firstName || ''} ${patient.lastName || ''}`.trim() ||
                                        `Patient #${patient.id}`}
                                    {' - '}
                                    {patient.patientCode || patient.id}
                                </option>
                            ))}
                        </select>

                        {patients.length === 0 && (
                            <small className="appointment-booking-warning">
                                No patients available. Register a patient first.
                            </small>
                        )}
                    </div>

                    <div
                        className="appointment-booking-field"
                        style={getFieldStyle(1)}
                    >
                        <label><FaUserMd /> Select Doctor *</label>

                        <select
                            name="doctorId"
                            value={formData.doctorId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Choose Doctor</option>

                            {doctors.map(doctor => (
                                <option key={doctor.id} value={doctor.id}>
                                    {doctor.fullName ||
                                        `${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() ||
                                        `Doctor #${doctor.id}`}
                                    {' - '}
                                    {doctor.specialization || ''}
                                </option>
                            ))}
                        </select>

                        {doctors.length === 0 && (
                            <small className="appointment-booking-warning">
                                No doctors available. Register a doctor first.
                            </small>
                        )}
                    </div>

                </div>

                {/* SELECTION PREVIEW */}
                {(selectedPatient || selectedDoctor) && (
                    <div className="appointment-booking-preview">

                        {selectedPatient && (
                            <div>
                                <FaUser />
                                <span>
                                    Patient: <strong>
                                        {selectedPatient.fullName ||
                                            `${selectedPatient.firstName || ''} ${selectedPatient.lastName || ''}`.trim()}
                                    </strong>
                                </span>
                            </div>
                        )}

                        {selectedDoctor && (
                            <div>
                                <FaUserMd />
                                <span>
                                    Doctor: <strong>
                                        {selectedDoctor.fullName ||
                                            `Dr. ${selectedDoctor.firstName || ''} ${selectedDoctor.lastName || ''}`.trim()}
                                    </strong>
                                </span>
                            </div>
                        )}

                    </div>
                )}

                {/* APPOINTMENT DETAILS */}
                <div className="appointment-booking-subheading">
                    <FaCalendarCheck /> Appointment Details
                </div>

                <div className="appointment-booking-grid">

                    <div
                        className="appointment-booking-field"
                        style={getFieldStyle(2)}
                    >
                        <label><FaCalendarAlt /> Appointment Date *</label>

                        <input
                            type="date"
                            name="appointmentDate"
                            min={new Date().toLocaleDateString('en-CA')}
                            value={formData.appointmentDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div
                        className="appointment-booking-field"
                        style={getFieldStyle(3)}
                    >
                        <label><FaClock /> Appointment Time *</label>

                        <input
                            type="time"
                            name="appointmentTime"
                            value={formData.appointmentTime}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div
                        className="appointment-booking-field"
                        style={getFieldStyle(4)}
                    >
                        <label><FaStethoscope /> Reason *</label>

                        <input
                            type="text"
                            name="reason"
                            placeholder="Enter appointment reason"
                            value={formData.reason}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div
                        className="appointment-booking-field"
                        style={getFieldStyle(5)}
                    >
                        <label><FaCalendarCheck /> Appointment Status *</label>

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            required
                        >
                            <option value="SCHEDULED">Scheduled</option>
                            <option value="COMPLETED">Completed</option>
                            <option value="CANCELLED">Cancelled</option>
                        </select>
                    </div>

                </div>

                {/* NOTES */}
                <div className="appointment-booking-subheading">
                    <FaNotesMedical /> Additional Notes
                </div>

                <div
                    className="appointment-booking-field full-width"
                    style={getFieldStyle(6)}
                >
                    <label><FaNotesMedical /> Notes</label>

                    <textarea
                        name="notes"
                        rows="4"
                        placeholder="Enter additional appointment notes..."
                        value={formData.notes}
                        onChange={handleChange}
                    />
                </div>

                {/* ACTIONS */}
                <div className="appointment-booking-actions">

                    <button
                        type="submit"
                        className="appointment-booking-submit"
                        disabled={
                            loading ||
                            patients.length === 0 ||
                            doctors.length === 0
                        }
                    >
                        <FaSave />
                        {loading ? 'Booking Appointment...' : 'Book Appointment'}
                    </button>

                    <button
                        type="button"
                        className="appointment-booking-cancel"
                        onClick={() => navigate('/appointments')}
                    >
                        Cancel
                    </button>

                </div>

            </form>

            <div className="appointment-booking-footer">
                MEDCORE HMS · APPOINTMENT MANAGEMENT SYSTEM
            </div>

        </div>
    );
};

export default AppointmentBooking;