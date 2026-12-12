
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
    FaArrowLeft,
    FaEdit,
    FaFileMedical,
    FaUser,
    FaUserMd,
    FaCalendarAlt,
    FaHashtag,
    FaHeartbeat,
    FaStethoscope,
    FaClipboardList,
    FaSyncAlt,
    FaCheckCircle,
    FaExclamationCircle,
    FaNotesMedical,
    FaClock
} from 'react-icons/fa';

import medicalRecordService from '../../services/medicalRecordService';
import { useMedicalRecordDetailsAnimation } from '../../animations/medicalRecordDetailsAnimation';
import '../../styles/medicalRecordDetails.css';

function MedicalRecordDetails() {
    const { id } = useParams();

    const [record, setRecord] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const { visible, getItemStyle } =
        useMedicalRecordDetailsAnimation(loading);

    const loadRecord = async () => {
        try {
            setLoading(true);
            setError('');

            const response =
                await medicalRecordService.getMedicalRecordById(id);

            const data = response?.data?.data ??
                response?.data ??
                response;

            setRecord(data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load medical record details.'
            );
            setRecord(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRecord();
    }, [id]);

    const formatDate = (date) => {
        if (!date) return 'N/A';

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return date;

        return parsedDate.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const InfoItem = ({ icon: Icon, label, value, emoji }) => (
        <div className="medical-record-info-item">
            <div className="medical-record-info-icon">
                <Icon />
            </div>

            <div className="medical-record-info-content">
                <span>{emoji} {label}</span>
                <strong>{value ?? 'N/A'}</strong>
            </div>
        </div>
    );

    const ClinicalCard = ({ icon: Icon, title, value, emoji }) => (
        <div className="medical-record-clinical-card">
            <div className="medical-record-clinical-heading">
                <span className="medical-record-clinical-icon">
                    <Icon />
                </span>
                <h5>{emoji} {title}</h5>
            </div>

            <p>{value || `No ${title.toLowerCase()} recorded.`}</p>
        </div>
    );

    if (loading) {
        return (
            <div className="medical-record-details-page">
                <div className="medical-record-loading">
                    <div className="medical-record-spinner"></div>
                    <h4>Loading Medical Record...</h4>
                    <p>Please wait while we retrieve the details 🩺</p>
                </div>
            </div>
        );
    }

    if (!record) {
        return (
            <div className="medical-record-details-page">
                <div className="medical-record-error">
                    <FaExclamationCircle />
                    <h4>Medical Record Not Found</h4>
                    <p>{error || 'Unable to find this medical record.'}</p>

                    <Link to="/medical-records" className="medical-record-btn secondary">
                        <FaArrowLeft /> Back to Medical Records
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className={`medical-record-details-page ${visible ? 'visible' : ''}`}>

            <div className="medical-record-details-container">

                {/* Header */}
                <div
                    className="medical-record-details-header"
                    style={getItemStyle(0)}
                >
                    <div className="medical-record-header-title">
                        <div className="medical-record-main-icon">
                            <FaFileMedical />
                        </div>

                        <div>
                            <span className="medical-record-eyebrow">
                                🏥 MEDCORE HMS
                            </span>
                            <h2>Medical Record Details</h2>
                            <p>
                                📋 Record Number: {record.recordNumber || 'N/A'}
                            </p>
                        </div>
                    </div>

                    <div className="medical-record-header-actions">
                        <Link
                            to={`/medical-records/${id}/edit`}
                            className="medical-record-btn edit"
                        >
                            <FaEdit /> Edit Record
                        </Link>

                        <Link
                            to="/medical-records"
                            className="medical-record-btn secondary"
                        >
                            <FaArrowLeft /> Back
                        </Link>
                    </div>
                </div>

                {error && (
                    <div className="medical-record-alert">
                        <FaExclamationCircle /> {error}
                    </div>
                )}

                {/* Record Information */}
                <section
                    className="medical-record-section"
                    style={getItemStyle(1)}
                >
                    <div className="medical-record-section-heading">
                        <FaFileMedical />
                        <h4>📄 Record Information</h4>
                    </div>

                    <div className="medical-record-info-grid">
                        <InfoItem icon={FaHashtag} label="Record ID" value={record.id} emoji="🆔" />
                        <InfoItem icon={FaFileMedical} label="Record Number" value={record.recordNumber} emoji="📋" />
                        <InfoItem icon={FaCalendarAlt} label="Record Date" value={formatDate(record.recordDate || record.date)} emoji="📅" />
                        <InfoItem icon={FaCheckCircle} label="Status" value={record.status} emoji="✅" />
                    </div>
                </section>

                {/* Patient and Doctor */}
                <section
                    className="medical-record-section"
                    style={getItemStyle(2)}
                >
                    <div className="medical-record-section-heading">
                        <FaUser />
                        <h4>👨‍⚕️ Patient & Doctor Information</h4>
                    </div>

                    <div className="medical-record-info-grid">
                        <InfoItem icon={FaUser} label="Patient Name" value={record.patientName} emoji="🧑" />
                        <InfoItem icon={FaHashtag} label="Patient ID" value={record.patientId} emoji="🆔" />
                        <InfoItem icon={FaUserMd} label="Doctor Name" value={record.doctorName} emoji="👨‍⚕️" />
                        <InfoItem icon={FaHashtag} label="Doctor ID" value={record.doctorId} emoji="🆔" />
                        <InfoItem icon={FaCalendarAlt} label="Appointment ID" value={record.appointmentId} emoji="📅" />
                    </div>
                </section>

                {/* Clinical Information */}
                <section
                    className="medical-record-section"
                    style={getItemStyle(3)}
                >
                    <div className="medical-record-section-heading">
                        <FaHeartbeat />
                        <h4>🩺 Clinical Information</h4>
                    </div>

                    <div className="medical-record-clinical-grid">
                        <ClinicalCard
                            icon={FaHeartbeat}
                            title="Symptoms"
                            value={record.symptoms}
                            emoji="🤒"
                        />

                        <ClinicalCard
                            icon={FaStethoscope}
                            title="Diagnosis"
                            value={record.diagnosis}
                            emoji="🔬"
                        />

                        <ClinicalCard
                            icon={FaClipboardList}
                            title="Treatment Plan"
                            value={record.treatmentPlan}
                            emoji="💊"
                        />

                        <ClinicalCard
                            icon={FaClock}
                            title="Follow-up Date"
                            value={formatDate(record.followUpDate || record.followupDate)}
                            emoji="📆"
                        />
                    </div>
                </section>

                {/* Refresh */}
                <div
                    className="medical-record-footer"
                    style={getItemStyle(4)}
                >
                    <button
                        className="medical-record-btn refresh"
                        onClick={loadRecord}
                        disabled={loading}
                    >
                        <FaSyncAlt /> Refresh Details
                    </button>

                    <span>
                        <FaNotesMedical /> Medical information is confidential 🔒
                    </span>
                </div>

            </div>
        </div>
    );
}

export default MedicalRecordDetails;
