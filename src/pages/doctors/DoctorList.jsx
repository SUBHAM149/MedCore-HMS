
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import doctorService from '../../services/doctorService';
import '../../styles/doctor.css';
import { useDoctorAnimation } from '../../animations/doctorAnimation';

function DoctorList() {
    const [doctors, setDoctors] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const visible = useDoctorAnimation(loading);

    const loadDoctors = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await doctorService.getAllDoctors();

            // Check the complete API response in browser console
            console.log('Doctor API Response:', data);

            const doctorList = Array.isArray(data)
                ? data
                : Array.isArray(data?.data)
                    ? data.data
                    : [];

            setDoctors(doctorList);

        } catch (err) {
            console.error('Doctor loading error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to load doctors. Please check your backend connection.'
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDoctors();
    }, []);

    const filteredDoctors = useMemo(() => {
        const keyword = search.toLowerCase().trim();

        if (!keyword) return doctors;

        return doctors.filter((doctor) => {
            const searchableText = [
                doctor.doctorCode,
                doctor.firstName,
                doctor.lastName,
                doctor.fullName,
                doctor.email,
                doctor.phoneNumber,
                doctor.specialization,
                doctor.qualification,
                doctor.hospitalName,
                doctor.hospital?.hospitalName,
                doctor.hospital?.name,
                doctor.departmentName
            ]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();

            return searchableText.includes(keyword);
        });
    }, [doctors, search]);

    return (
        <div className={`container-fluid doctor-page doctor-reveal ${visible ? 'doctor-visible' : ''}`}>

            <div className="doctor-header mb-4">

                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

                    <div>
                        <h2>Doctor Management</h2>
                        <p>Manage hospital doctors and their information.</p>
                    </div>

                    <div className="d-flex flex-wrap gap-2 doctor-header-actions">

                        <button
                            type="button"
                            className="btn btn-outline-primary doctor-refresh-btn"
                            onClick={loadDoctors}
                            disabled={loading}
                        >
                            {loading ? 'Loading...' : 'Refresh'}
                        </button>

                        <Link
                            to="/doctors/register"
                            className="btn doctor-add-btn"
                        >
                            + Register Doctor
                        </Link>

                    </div>

                </div>

            </div>

            <div className="card doctor-card">

                <div className="card-body doctor-card-body">

                    <div className="row mb-4">
                        <div className="col-md-6">

                            <input
                                type="search"
                                className="form-control doctor-search"
                                placeholder="Search by name, code, email, specialization..."
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                            />

                        </div>
                    </div>

                    {loading && (
                        <div className="doctor-loading">
                            Loading doctors...
                        </div>
                    )}

                    {error && (
                        <div className="alert alert-danger doctor-error">
                            {error}
                        </div>
                    )}

                    {!loading && !error && (
                        <>
                            <div className="doctor-total">
                                Total Doctors: <strong>{filteredDoctors.length}</strong>
                            </div>

                            <div className="table-responsive">

                                <table className="table table-hover align-middle doctor-table">

                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Doctor Code</th>
                                            <th>Doctor Name</th>
                                            <th>Specialization</th>
                                            <th>Experience</th>
                                            <th>Consultation Fee</th>
                                            <th>Hospital</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {filteredDoctors.length > 0 ? (
                                            filteredDoctors.map((doctor) => (

                                                <tr key={doctor.id}>

                                                    <td>{doctor.id}</td>

                                                    <td className="doctor-code">
                                                        {doctor.doctorCode || '-'}
                                                    </td>

                                                    <td>
                                                        {doctor.fullName ||
                                                            `${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() ||
                                                            '-'}
                                                    </td>

                                                    <td>
                                                        {doctor.specialization || '-'}
                                                    </td>

                                                    <td>
                                                        {doctor.yearsOfExperience ?? '-'} years
                                                    </td>

                                                    <td>
                                                        {doctor.consultationFee != null
                                                            ? `₹${doctor.consultationFee}`
                                                            : '-'}
                                                    </td>

                                                    <td>
                                                        {doctor.hospitalName ||
                                                            doctor.hospital?.hospitalName ||
                                                            doctor.hospital?.name ||
                                                            doctor.hospital?.name ||
                                                            '-'}
                                                    </td>

                                                    <td>
                                                        <span className={`doctor-status ${
                                                            doctor.isActive
                                                                ? 'doctor-status-active'
                                                                : 'doctor-status-inactive'
                                                        }`}>
                                                            {doctor.isActive ? 'Active' : 'Inactive'}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <Link
                                                            to={`/doctors/${doctor.id}`}
                                                            className="doctor-view-btn"
                                                        >
                                                            View
                                                        </Link>
                                                    </td>

                                                </tr>

                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="9" className="doctor-empty">
                                                    No doctors found.
                                                </td>
                                            </tr>
                                        )}

                                    </tbody>

                                </table>

                            </div>
                        </>
                    )}

                </div>

            </div>

        </div>
    );
}

export default DoctorList;
