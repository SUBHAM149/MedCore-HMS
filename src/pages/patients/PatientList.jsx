
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import patientService from '../../services/patientService';

import '../../styles/patient.css';
import { usePatientAnimation } from '../../animations/patientAnimation';

function PatientList() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    const visible = usePatientAnimation(loading);

    // Load patients
    const loadPatients = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await patientService.getAllPatients();

            setPatients(Array.isArray(data) ? data : []);

        } catch (err) {
            console.error(err);
            setError('Unable to load patients. Check your backend connection.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPatients();
    }, []);

    // Search patients
    const filteredPatients = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        if (!keyword) return patients;

        return patients.filter((patient) =>
            [
                patient.patientCode,
                patient.firstName,
                patient.lastName,
                patient.patientName,
                patient.gender,
                patient.bloodGroup,
                patient.address,
                patient.emergencyContact
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(keyword)
                )
        );
    }, [patients, search]);

    return (
        <div className={`container-fluid patient-page ${visible ? 'patient-visible' : ''}`}>

            {/* HEADER */}
            <div className="patient-header mb-4 patient-reveal patient-visible">

                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

                    <div>
                        <h2>Patient Management</h2>

                        <p>
                            View and manage registered patients.
                        </p>
                    </div>

                    <Link
                        to="/patients/register"
                        className="patient-add-btn"
                    >
                        + Register Patient
                    </Link>

                </div>

            </div>

            {/* PATIENT TABLE CARD */}
            <div className="patient-card patient-reveal patient-visible">

                <div className="patient-card-body">

                    {/* SEARCH AND REFRESH */}
                    <div className="patient-toolbar">

                        <input
                            type="search"
                            className="form-control patient-search"
                            placeholder="Search patients..."
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />

                        <button
                            type="button"
                            className="btn btn-outline-primary patient-refresh-btn"
                            onClick={loadPatients}
                            disabled={loading}
                        >
                            {loading ? 'Loading...' : '↻ Refresh'}
                        </button>

                    </div>

                    {/* LOADING */}
                    {loading && (
                        <div className="patient-loading">
                            Loading patients...
                        </div>
                    )}

                    {/* ERROR */}
                    {error && (
                        <div className="alert alert-danger patient-error">
                            {error}
                        </div>
                    )}

                    {/* PATIENT DATA */}
                    {!loading && !error && (
                        <>

                            <p className="patient-total">
                                Total patients: {filteredPatients.length}
                            </p>

                            <div className="table-responsive">

                                <table className="table table-hover align-middle patient-table">

                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Patient Code</th>
                                            <th>Date of Birth</th>
                                            <th>Gender</th>
                                            <th>Blood Group</th>
                                            <th>Emergency Contact</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {filteredPatients.map((patient, index) => (

                                            <tr
                                                key={patient.id}
                                                style={{
                                                    animation: `patientPageEnter 0.4s ease ${index * 0.04}s both`
                                                }}
                                            >

                                                <td>{patient.id}</td>

                                                <td className="patient-code">
                                                    {patient.patientCode || '-'}
                                                </td>

                                                <td>{patient.dateOfBirth || '-'}</td>

                                                <td>{patient.gender || '-'}</td>

                                                <td>{patient.bloodGroup || '-'}</td>

                                                <td>{patient.emergencyContact || '-'}</td>

                                                <td>
                                                    <Link
                                                        to={`/patients/${patient.id}`}
                                                        className="btn btn-sm btn-outline-primary patient-view-btn"
                                                    >
                                                        View
                                                    </Link>
                                                </td>

                                            </tr>

                                        ))}

                                        {filteredPatients.length === 0 && (
                                            <tr>
                                                <td colSpan="7" className="patient-empty">
                                                    No patients found.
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

export default PatientList;
