
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import patientService from '../../services/patientService';
import '../../styles/patientDetails.css';
import { usePatientDetailsAnimation } from '../../animations/patientDetailsAnimation';

function PatientDetails() {
    const { id } = useParams();

    const visible = usePatientDetailsAnimation();

    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPatient = async () => {
            try {
                setLoading(true);
                setError('');

                const data = await patientService.getPatientById(id);
                setPatient(data);

            } catch (err) {
                console.error(err);
                setError('Unable to load patient details.');

            } finally {
                setLoading(false);
            }
        };

        fetchPatient();
    }, [id]);

    if (loading) {
        return (
            <div className="patient-details-loading">
                Loading patient details...
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-4">
                <div className="alert alert-danger patient-details-alert">
                    {error}
                </div>

                <Link to="/patients" className="btn btn-primary">
                    Back to Patients
                </Link>
            </div>
        );
    }

    if (!patient) {
        return (
            <div className="container py-4">
                <div className="alert alert-warning patient-details-alert">
                    Patient not found.
                </div>

                <Link to="/patients" className="btn btn-primary">
                    Back to Patients
                </Link>
            </div>
        );
    }

    const fields = [
        ['Patient ID', patient.id],
        ['Patient Code', patient.patientCode],
        ['User ID', patient.userId],
        ['Date of Birth', patient.dateOfBirth],
        ['Gender', patient.gender],
        ['Blood Group', patient.bloodGroup],
        ['Address', patient.address],
        ['Emergency Contact', patient.emergencyContact],
        ['Emergency Contact Name', patient.emergencyContactName],
        ['Allergies', patient.allergies],
        ['Medical History', patient.medicalHistory]
    ];

    return (
        <div className={`container-fluid patient-details-page patient-details-reveal ${visible ? 'visible' : ''}`}>

            {/* HEADER */}
            <div className="patient-details-header mb-4">

                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">

                    <div>
                        <h2>Patient Details</h2>

                        <p className="mb-0">
                            Complete patient information
                        </p>
                    </div>

                    <div className="d-flex gap-2 patient-details-actions">

                        <Link
                            to={`/patients/${id}/edit`}
                            className="patient-details-edit-btn"
                        >
                            Edit Patient
                        </Link>

                        <Link
                            to="/patients"
                            className="btn btn-outline-primary patient-details-back-btn"
                        >
                            Back to Patients
                        </Link>

                    </div>

                </div>

            </div>

            {/* PATIENT INFORMATION */}
            <div className="card patient-details-card">

                <div className="card-body">

                    {/* PROFILE */}
                    <div className="patient-details-profile mb-4">

                        <h4 className="mb-2">
                            {patient.patientName ||
                                patient.patientCode ||
                                `Patient #${patient.id}`}
                        </h4>

                        <span className="patient-details-badge">
                            {patient.patientCode || 'Patient'}
                        </span>

                    </div>

                    <h5 className="mb-3">Personal & Medical Information</h5>

                    <div className="row g-3">

                        {fields.map(([label, value]) => (
                            <div className="col-md-6 col-lg-4" key={label}>

                                <div className="patient-detail-item">

                                    <div className="patient-detail-label">
                                        {label}
                                    </div>

                                    <div className="patient-detail-value">
                                        {value ?? '-'}
                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default PatientDetails;
