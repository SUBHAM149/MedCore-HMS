import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import {
    FaCalendarCheck,
    FaCalendarAlt,
    FaCheckCircle,
    FaTimesCircle,
    FaSearch,
    FaFilter,
    FaSyncAlt,
    FaUser,
    FaUserMd,
    FaClock,
    FaArrowRight,
    FaCalendarPlus
} from 'react-icons/fa';

import appointmentService from '../../services/appointmentService';
import patientService from '../../services/patientService';
import doctorService from '../../services/doctorService';

import '../../styles/appointment.css';

import {
    useAppointmentAnimation,
    useAnimatedCount
} from '../../animations/appointmentAnimation';

function AppointmentList() {
    const [appointments, setAppointments] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const [patientFilter, setPatientFilter] = useState('');
    const [doctorFilter, setDoctorFilter] = useState('');

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');

    const { visible, getItemStyle } =
        useAppointmentAnimation(loading);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setRefreshing(true);
            setError('');

            const [
                appointmentResponse,
                patientResponse,
                doctorResponse
            ] = await Promise.all([
                appointmentService.getAllAppointments(),
                patientService.getAllPatients(),
                doctorService.getAllDoctors()
            ]);

            const appointmentData =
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

            setAppointments(
                Array.isArray(appointmentData) ? appointmentData : []
            );

            setPatients(
                Array.isArray(patientData) ? patientData : []
            );

            setDoctors(
                Array.isArray(doctorData) ? doctorData : []
            );

        } catch (err) {
            console.error('Error loading appointments:', err);

            setError(
                err.response?.data?.message ||
                'Unable to load appointment information.'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const getPatientName = (appointment) => {
        if (appointment.patientName) {
            return appointment.patientName;
        }

        if (appointment.patient) {
            return appointment.patient.fullName ||
                `${appointment.patient.firstName || ''} ${appointment.patient.lastName || ''}`.trim();
        }

        return `Patient #${appointment.patientId || 'N/A'}`;
    };

    const getDoctorName = (appointment) => {
        if (appointment.doctorName) {
            return appointment.doctorName;
        }

        if (appointment.doctor) {
            return appointment.doctor.fullName ||
                `Dr. ${appointment.doctor.firstName || ''} ${appointment.doctor.lastName || ''}`.trim();
        }

        return `Doctor #${appointment.doctorId || 'N/A'}`;
    };

    const filteredAppointments = useMemo(() => {
        return appointments.filter((appointment) => {
            const patientName = getPatientName(appointment).toLowerCase();
            const doctorName = getDoctorName(appointment).toLowerCase();

            const searchText = [
                appointment.id,
                appointment.reason,
                appointment.status,
                patientName,
                doctorName
            ].join(' ').toLowerCase();

            const matchesSearch =
                searchText.includes(search.toLowerCase());

            const matchesStatus =
                !statusFilter || appointment.status === statusFilter;

            const matchesDate =
                !dateFilter || appointment.appointmentDate === dateFilter;

            const matchesPatient =
                !patientFilter ||
                String(appointment.patientId ?? appointment.patient?.id) === patientFilter;

            const matchesDoctor =
                !doctorFilter ||
                String(appointment.doctorId ?? appointment.doctor?.id) === doctorFilter;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesDate &&
                matchesPatient &&
                matchesDoctor
            );
        });
    }, [
        appointments,
        search,
        statusFilter,
        dateFilter,
        patientFilter,
        doctorFilter
    ]);

    const resetFilters = () => {
        setSearch('');
        setStatusFilter('');
        setDateFilter('');
        setPatientFilter('');
        setDoctorFilter('');
    };

    const totalAppointments = appointments.length;

    const scheduledCount = appointments.filter(
        a => a.status === 'SCHEDULED'
    ).length;

    const completedCount = appointments.filter(
        a => a.status === 'COMPLETED'
    ).length;

    const cancelledCount = appointments.filter(
        a => a.status === 'CANCELLED'
    ).length;

    const animatedTotal = useAnimatedCount(totalAppointments);
    const animatedScheduled = useAnimatedCount(scheduledCount);
    const animatedCompleted = useAnimatedCount(completedCount);
    const animatedCancelled = useAnimatedCount(cancelledCount);

    const getStatusClass = (status) => {
        switch (status) {
            case 'COMPLETED':
                return 'appointment-status-completed';

            case 'CANCELLED':
                return 'appointment-status-cancelled';

            default:
                return 'appointment-status-scheduled';
        }
    };

    if (loading) {
        return (
            <div className="appointment-loading-page">
                <div className="appointment-loader">
                    <FaCalendarCheck />
                </div>

                <h4>Loading Appointments</h4>
                <p>Preparing your hospital appointment dashboard...</p>
            </div>
        );
    }

    return (
        <div className={`appointment-page ${visible ? 'appointment-visible' : ''}`}>

            <div className="appointment-background-glow"></div>

            {/* HEADER */}
            <div className="appointment-header appointment-reveal">

                <div>
                    <span className="appointment-overline">
                        MEDCORE HMS / MANAGEMENT
                    </span>

                    <h2>
                        Appointment <span>Management</span>
                    </h2>

                    <p>
                        Manage, track and monitor hospital appointments.
                    </p>
                </div>

                <Link
                    to="/appointments/book"
                    className="appointment-book-btn"
                >
                    <FaCalendarPlus />
                    Book Appointment
                    <FaArrowRight />
                </Link>

            </div>

            {/* ERROR */}
            {error && (
                <div className="appointment-error appointment-reveal">
                    <span>{error}</span>

                    <button onClick={loadData}>
                        Try Again
                    </button>
                </div>
            )}

            {/* STATISTICS */}
            <div className="appointment-stats-grid">

                <div
                    className="appointment-stat-card appointment-total appointment-reveal"
                    style={getItemStyle(0)}
                >
                    <div className="appointment-stat-icon">
                        <FaCalendarAlt />
                    </div>

                    <div>
                        <p>Total Appointments</p>
                        <h3>{animatedTotal}</h3>
                        <span>All registered appointments</span>
                    </div>
                </div>

                <div
                    className="appointment-stat-card appointment-scheduled appointment-reveal"
                    style={getItemStyle(1)}
                >
                    <div className="appointment-stat-icon">
                        <FaClock />
                    </div>

                    <div>
                        <p>Scheduled</p>
                        <h3>{animatedScheduled}</h3>
                        <span>Upcoming appointments</span>
                    </div>
                </div>

                <div
                    className="appointment-stat-card appointment-completed appointment-reveal"
                    style={getItemStyle(2)}
                >
                    <div className="appointment-stat-icon">
                        <FaCheckCircle />
                    </div>

                    <div>
                        <p>Completed</p>
                        <h3>{animatedCompleted}</h3>
                        <span>Successfully completed</span>
                    </div>
                </div>

                <div
                    className="appointment-stat-card appointment-cancelled appointment-reveal"
                    style={getItemStyle(3)}
                >
                    <div className="appointment-stat-icon">
                        <FaTimesCircle />
                    </div>

                    <div>
                        <p>Cancelled</p>
                        <h3>{animatedCancelled}</h3>
                        <span>Cancelled appointments</span>
                    </div>
                </div>

            </div>

            {/* SEARCH AND FILTER */}
            <div className="appointment-filter-card appointment-reveal">

                <div className="appointment-section-heading">
                    <div className="appointment-section-icon">
                        <FaFilter />
                    </div>

                    <div>
                        <h4>Search & Filter</h4>
                        <p>Find appointments using different criteria.</p>
                    </div>
                </div>

                <div className="appointment-filter-grid">

                    <div className="appointment-input-group">
                        <label>
                            <FaSearch /> Search Appointments
                        </label>

                        <input
                            type="text"
                            placeholder="Search ID, patient, doctor, reason..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="appointment-input-group">
                        <label>Appointment Status</label>

                        <select
                            value={statusFilter}
                            onChange={e => setStatusFilter(e.target.value)}
                        >
                            <option value="">All Statuses</option>
                            <option value="SCHEDULED">Scheduled</option>
                            <option value="COMPLETED">Completed</option>
                            <option value="CANCELLED">Cancelled</option>
                        </select>
                    </div>

                    <div className="appointment-input-group">
                        <label>
                            <FaCalendarAlt /> Appointment Date
                        </label>

                        <input
                            type="date"
                            value={dateFilter}
                            onChange={e => setDateFilter(e.target.value)}
                        />
                    </div>

                    <div className="appointment-input-group">
                        <label>
                            <FaUser /> Patient
                        </label>

                        <select
                            value={patientFilter}
                            onChange={e => setPatientFilter(e.target.value)}
                        >
                            <option value="">All Patients</option>

                            {patients.map(patient => (
                                <option key={patient.id} value={patient.id}>
                                    {patient.firstName} {patient.lastName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="appointment-input-group">
                        <label>
                            <FaUserMd /> Doctor
                        </label>

                        <select
                            value={doctorFilter}
                            onChange={e => setDoctorFilter(e.target.value)}
                        >
                            <option value="">All Doctors</option>

                            {doctors.map(doctor => (
                                <option key={doctor.id} value={doctor.id}>
                                    Dr. {doctor.firstName} {doctor.lastName}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>

                <button
                    className="appointment-reset-btn"
                    onClick={resetFilters}
                >
                    <FaSyncAlt /> Reset Filters
                </button>

            </div>

            {/* APPOINTMENT RECORDS */}
            <div className="appointment-record-card appointment-reveal">

                <div className="appointment-record-header">

                    <div>
                        <h4>Appointment Records</h4>
                        <p>
                            Showing {filteredAppointments.length} of {totalAppointments} appointments
                        </p>
                    </div>

                    <button
                        className={`appointment-refresh-btn ${refreshing ? 'refreshing' : ''}`}
                        onClick={loadData}
                        disabled={refreshing}
                    >
                        <FaSyncAlt />
                        {refreshing ? 'Refreshing...' : 'Refresh'}
                    </button>

                </div>

                <div className="appointment-table-wrapper">

                    <table className="appointment-table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Patient</th>
                                <th>Doctor</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Reason</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredAppointments.length > 0 ? (

                                filteredAppointments.map((appointment, index) => (

                                    <tr
                                        key={appointment.id}
                                        className="appointment-table-row"
                                        style={getItemStyle(index)}
                                    >

                                        <td>
                                            <span className="appointment-id">
                                                #{appointment.id}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="appointment-person">
                                                <div className="appointment-person-icon">
                                                    <FaUser />
                                                </div>

                                                <span>
                                                    {getPatientName(appointment)}
                                                </span>
                                            </div>
                                        </td>

                                        <td>
                                            <div className="appointment-person">
                                                <div className="appointment-doctor-icon">
                                                    <FaUserMd />
                                                </div>

                                                <span>
                                                    {getDoctorName(appointment)}
                                                </span>
                                            </div>
                                        </td>

                                        <td>{appointment.appointmentDate || 'N/A'}</td>

                                        <td>
                                            <span className="appointment-time">
                                                <FaClock />
                                                {appointment.appointmentTime || 'N/A'}
                                            </span>
                                        </td>

                                        <td className="appointment-reason">
                                            {appointment.reason || 'N/A'}
                                        </td>

                                        <td>
                                            <span className={`appointment-status ${getStatusClass(appointment.status)}`}>
                                                {appointment.status}
                                            </span>
                                        </td>

                                        <td>
                                            <Link
                                                to={`/appointments/${appointment.id}`}
                                                className="appointment-view-btn"
                                            >
                                                View <FaArrowRight />
                                            </Link>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="8">
                                        <div className="appointment-empty">
                                            <FaCalendarCheck />
                                            <h5>No Appointments Found</h5>
                                            <p>Try changing your search or filters.</p>
                                        </div>
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            <div className="appointment-footer">
                MEDCORE HMS · APPOINTMENT MANAGEMENT SYSTEM
            </div>

        </div>
    );
}

export default AppointmentList;