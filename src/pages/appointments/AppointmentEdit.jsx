import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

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
    FaEdit,
    FaCheckCircle
} from 'react-icons/fa';

import appointmentService from '../../services/appointmentService';
import patientService from '../../services/patientService';
import doctorService from '../../services/doctorService';

import '../../styles/appointmentEdit.css';

import {
    useAppointmentEditAnimation
} from '../../animations/appointmentEditAnimation';

function AppointmentEdit() {
    const { id } = useParams();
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

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const { visible, getFieldStyle } =
        useAppointmentEditAnimation(loading);

    useEffect(() => {
        loadPageData();
    }, [id]);

    const loadPageData = async () => {
        try {
            setLoading(true);
            setError('');

            const [
                appointmentResponse,
                patientResponse,
                doctorResponse
            ] = await Promise.all([
                appointmentService.getAppointmentById(id),
                patientService.getAllPatients(),
                doctorService.getAllDoctors()
            ]);

            const appointment =
                appointmentResponse?.data?.data ??
                appointmentResponse?.data ??
                appointmentResponse;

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

            setFormData({
                patientId: appointment.patientId ?? appointment.patient?.id ?? '',
                doctorId: appointment.doctorId ?? appointment.doctor?.id ?? '',
                appointmentDate: appointment.appointmentDate || '',
                appointmentTime: appointment.appointmentTime?.substring(0, 5) || '',
                reason: appointment.reason || '',
                notes: appointment.notes || '',
                status: appointment.status || 'SCHEDULED'
            });

        } catch (err) {
            console.error('Error loading appointment:', err);

            setError(
                err.response?.data?.message ||
                'Unable to load appointment information.'
            );
        } finally {
            setLoading(false);
        }
    };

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

        try {
            setSaving(true);
            setError('');
            setSuccess('');

            const requestData = {
                patientId: Number(formData.patientId),
                doctorId: Number(formData.doctorId),
                appointmentDate: formData.appointmentDate,
                appointmentTime: formData.appointmentTime,
                reason: formData.reason.trim(),
                notes: formData.notes.trim(),
                status: formData.status
            };

            await appointmentService.updateAppointment(id, requestData);

            setSuccess('Appointment updated successfully!');

            setTimeout(() => {
                navigate(`/appointments/${id}`);
            }, 1000);

        } catch (err) {
            console.error('Error updating appointment:', err);

            setError(
                err.response?.data?.message ||
                'Unable to update appointment. Please check your information.'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="appointment-edit-loading">
                <div className="appointment-edit-loader">
                    <FaCalendarCheck />
                </div>

                <h4>Preparing Appointment</h4>
                <p>Loading appointment information...</p>
            </div>
        );
    }

    if (error && !formData.patientId) {
        return (
            <div className="appointment-edit-error-page">
                <div className="appointment-edit-alert error">
                    {error}
                </div>

                <Link to="/appointments" className="appointment-edit-back">
                    <FaArrowLeft /> Back to Appointments
                </Link>
            </div>
        );
    }

    return (
        <div className={`appointment-edit-page ${visible ? 'appointment-edit-visible' : ''}`}>

            <div className="appointment-edit-glow"></div>

            {/* HEADER */}
            <div className="appointment-edit-header appointment-edit-reveal">

                <div>
                    <span className="appointment-edit-overline">
                        MEDCORE HMS / APPOINTMENT MANAGEMENT
                    </span>

                    <h2>
                        Edit <span>Appointment</span>
                    </h2>

                    <p>
                        Update patient, doctor and appointment information.
                    </p>
                </div>

                <Link
                    to={`/appointments/${id}`}
                    className="appointment-edit-back"
                >
                    <FaArrowLeft /> Back to Details
                </Link>

            </div>

            {/* HERO */}
            <div className="appointment-edit-hero appointment-edit-reveal">

                <div className="appointment-edit-hero-icon">
                    <FaEdit />
                </div>

                <div>
                    <span>EDITING APPOINTMENT</span>
                    <h3>APT-{String(id).padStart(4, '0')}</h3>
                    <p>Make changes to the selected appointment.</p>
                </div>

                <div className="appointment-edit-hero-badge">
                    <FaCalendarCheck /> Update Record
                </div>

            </div>

            {/* FORM */}
            <form
                onSubmit={handleSubmit}
                className="appointment-edit-form appointment-edit-reveal"
            >

                <div className="appointment-edit-form-heading">
                    <div className="appointment-edit-section-icon">
                        <FaCalendarCheck />
                    </div>

                    <div>
                        <h4>Appointment Information</h4>
                        <p>Update the required details below.</p>
                    </div>
                </div>

                {error && (
                    <div className="appointment-edit-alert error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="appointment-edit-alert success">
                        <FaCheckCircle /> {success}
                    </div>
                )}

                {/* PATIENT AND DOCTOR */}
                <div className="appointment-edit-subheading">
                    <FaUser /> Patient & Doctor Information
                </div>

                <div className="appointment-edit-grid">

                    <div
                        className="appointment-edit-field"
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
                                    {patient.firstName} {patient.lastName}
                                    {' - '}
                                    {patient.patientCode || patient.id}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div
                        className="appointment-edit-field"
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
                                    Dr. {doctor.firstName} {doctor.lastName}
                                    {' - '}
                                    {doctor.specialization}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>

                {/* SELECTED PEOPLE */}
                {(selectedPatient || selectedDoctor) && (
                    <div className="appointment-edit-preview">

                        {selectedPatient && (
                            <div>
                                <FaUser />
                                <span>
                                    Patient: <strong>
                                        {selectedPatient.firstName} {selectedPatient.lastName}
                                    </strong>
                                </span>
                            </div>
                        )}

                        {selectedDoctor && (
                            <div>
                                <FaUserMd />
                                <span>
                                    Doctor: <strong>
                                        Dr. {selectedDoctor.firstName} {selectedDoctor.lastName}
                                    </strong>
                                </span>
                            </div>
                        )}

                    </div>
                )}

                {/* SCHEDULE */}
                <div className="appointment-edit-subheading">
                    <FaClock /> Appointment Schedule
                </div>

                <div className="appointment-edit-grid">

                    <div
                        className="appointment-edit-field"
                        style={getFieldStyle(2)}
                    >
                        <label><FaCalendarAlt /> Appointment Date *</label>

                        <input
                            type="date"
                            name="appointmentDate"
                            value={formData.appointmentDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div
                        className="appointment-edit-field"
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
                        className="appointment-edit-field"
                        style={getFieldStyle(4)}
                    >
                        <label><FaStethoscope /> Reason *</label>

                        <input
                            type="text"
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            placeholder="Enter appointment reason"
                            required
                        />
                    </div>

                    <div
                        className="appointment-edit-field"
                        style={getFieldStyle(5)}
                    >
                        <label><FaCalendarCheck /> Appointment Status</label>

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            required
                        >
                            <option value="SCHEDULED">SCHEDULED</option>
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="CANCELLED">CANCELLED</option>
                        </select>
                    </div>

                </div>

                {/* NOTES */}
                <div className="appointment-edit-subheading">
                    <FaNotesMedical /> Additional Notes
                </div>

                <div
                    className="appointment-edit-field full-width"
                    style={getFieldStyle(6)}
                >
                    <label><FaNotesMedical /> Notes</label>

                    <textarea
                        name="notes"
                        rows="4"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Enter additional notes..."
                    />
                </div>

                {/* ACTIONS */}
                <div className="appointment-edit-actions">

                    <button
                        type="submit"
                        className="appointment-edit-submit"
                        disabled={saving}
                    >
                        <FaSave />
                        {saving ? 'Updating Appointment...' : 'Save Changes'}
                    </button>

                    <Link
                        to={`/appointments/${id}`}
                        className="appointment-edit-cancel"
                    >
                        Cancel
                    </Link>

                </div>

            </form>

            <div className="appointment-edit-footer">
                MEDCORE HMS · APPOINTMENT MANAGEMENT SYSTEM
            </div>

        </div>
    );
}

export default AppointmentEdit;