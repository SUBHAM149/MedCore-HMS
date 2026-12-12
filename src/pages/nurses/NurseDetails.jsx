
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaUserNurse, FaArrowLeft, FaEdit, FaIdBadge } from 'react-icons/fa';
import nurseService from '../../services/nurseService';
import '../../styles/nurseDetails.css';
import { useNurseDetailsAnimation } from '../../animations/nurseDetailsAnimation';

function NurseDetails() {
    const { id } = useParams();

    const [nurse, setNurse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const {
        visible,
        getStaggerStyle,
        getInitials,
        formatValue
    } = useNurseDetailsAnimation(!loading && !!nurse);

    useEffect(() => {
        const fetchNurse = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await nurseService.getNurseById(id);
                const data = response?.data?.data ?? response?.data ?? response;

                setNurse(data);
            } catch (err) {
                console.error('Fetch nurse error:', err);
                setError(
                    err.response?.data?.message ||
                    'Unable to load nurse details.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchNurse();
    }, [id]);

    const fields = nurse ? [
        ['Nurse ID', nurse.id],
        ['Nurse Code', nurse.nurseCode],
        ['User ID', nurse.userId],
        ['First Name', nurse.firstName],
        ['Last Name', nurse.lastName],
        ['Email', nurse.email],
        ['Phone Number', nurse.phoneNumber],
        ['Qualification', nurse.qualification],
        ['Specialization', nurse.specialization],
        ['Experience (Years)', nurse.experienceYears],
        ['Joining Date', nurse.joiningDate],
        ['Shift', nurse.shift],
        ['Department', nurse.departmentName]
    ] : [];

    if (loading) {
        return (
            <div className="nurse-details-loading">
                <div className="nurse-details-spinner"></div>
                <h5>Loading Nurse Details...</h5>
                <p>Please wait a moment</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="nurse-details-page">
                <div className="nurse-details-message">
                    <h4>Unable to Load Nurse</h4>
                    <p>{error}</p>
                    <Link to="/nurses" className="nurse-details-back-btn">
                        <FaArrowLeft /> Back to Nurses
                    </Link>
                </div>
            </div>
        );
    }

    if (!nurse) {
        return (
            <div className="nurse-details-page">
                <div className="nurse-details-message">
                    <h4>Nurse Not Found</h4>
                    <p>The requested nurse record could not be found.</p>
                    <Link to="/nurses" className="nurse-details-back-btn">
                        <FaArrowLeft /> Back to Nurses
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className={`nurse-details-page ${visible ? 'nurse-details-visible' : ''}`}>

            {/* HEADER */}
            <div className="nurse-details-header nurse-details-reveal">
                <div>
                    <span className="nurse-details-overline">
                        MEDCORE HMS / NURSE MANAGEMENT
                    </span>

                    <h2>Nurse Details</h2>
                    <p>Complete professional and personal information</p>
                </div>

                <div className="nurse-details-actions">
                    <Link to={`/nurses/${id}/edit`} className="nurse-details-edit-btn">
                        <FaEdit /> Edit Nurse
                    </Link>

                    <Link to="/nurses" className="nurse-details-back-btn">
                        <FaArrowLeft /> Back
                    </Link>
                </div>
            </div>

            {/* PROFILE CARD */}
            <div className="nurse-profile-card nurse-details-reveal">
                <div className="nurse-profile-avatar">
                    {getInitials(nurse.firstName, nurse.lastName)}
                </div>

                <div className="nurse-profile-info">
                    <h3>
                        {`${nurse.firstName || ''} ${nurse.lastName || ''}`.trim()
                            || nurse.nurseCode
                            || `Nurse #${nurse.id}`}
                    </h3>

                    <span className="nurse-profile-code">
                        <FaIdBadge /> {nurse.nurseCode || 'Nurse'}
                    </span>

                    <p>
                        <FaUserNurse /> Healthcare Professional
                    </p>
                </div>

                <div className="nurse-profile-status">
                    <span className="nurse-status-dot"></span>
                    Nurse Profile
                </div>
            </div>

            {/* INFORMATION SECTION */}
            <div className="nurse-details-section nurse-details-reveal">
                <div className="nurse-details-section-heading">
                    <div className="nurse-section-icon">
                        <FaUserNurse />
                    </div>

                    <div>
                        <h4>Professional Information</h4>
                        <p>Registered nurse information and details</p>
                    </div>
                </div>

                <div className="nurse-details-grid">
                    {fields.map(([label, value], index) => (
                        <div
                            className="nurse-detail-item"
                            key={label}
                            style={getStaggerStyle(index)}
                        >
                            <span className="nurse-detail-label">
                                {label}
                            </span>

                            <span className="nurse-detail-value">
                                {formatValue(value)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* FOOTER */}
            <div className="nurse-details-footer nurse-details-reveal">
                <span>MedCore HMS</span>
                <span>Nurse Management System</span>
            </div>

        </div>
    );
}

export default NurseDetails;
