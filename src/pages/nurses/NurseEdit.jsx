
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
    FaUserNurse,
    FaArrowLeft,
    FaSave,
    FaIdBadge,
    FaBriefcase,
    FaBuilding,
    FaCalendarAlt,
    FaClock,
    FaGraduationCap,
    FaStethoscope,
    FaCheckCircle
} from 'react-icons/fa';

import nurseService from '../../services/nurseService';
import userService from '../../services/userService';
import '../../styles/nurseEdit.css';
import { useNurseEditAnimation } from '../../animations/nurseEditAnimation';

function NurseEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        userId: '',
        nurseCode: '',
        qualification: '',
        specialization: '',
        experienceYears: '',
        joiningDate: '',
        shift: '',
        departmentName: ''
    });

    const { visible, getFieldStyle, getInitials } =
        useNurseEditAnimation(loading);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                setError('');

                const [nurseResponse, userResponse] = await Promise.all([
                    nurseService.getNurseById(id),
                    userService.getAllUsers()
                ]);

                const nurse =
                    nurseResponse?.data?.data ??
                    nurseResponse?.data ??
                    nurseResponse;

                const userList =
                    userResponse?.data?.data ??
                    userResponse?.data ??
                    userResponse;

                setUsers(Array.isArray(userList) ? userList : []);

                setFormData({
                    userId: String(nurse.userId || ''),
                    nurseCode: nurse.nurseCode || '',
                    qualification: nurse.qualification || '',
                    specialization: nurse.specialization || '',
                    experienceYears: nurse.experienceYears ?? '',
                    joiningDate: nurse.joiningDate
                        ? String(nurse.joiningDate).substring(0, 10)
                        : '',
                    shift: nurse.shift || '',
                    departmentName: nurse.departmentName || ''
                });

            } catch (err) {
                console.error('Load nurse edit error:', err);
                setError(
                    err.response?.data?.message ||
                    'Unable to load nurse details.'
                );
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));

        setError('');
        setSuccess('');
    };

    const selectedUser = users.find(
        user => String(user.id) === String(formData.userId)
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError('');
            setSuccess('');

            const nurseData = {
                ...formData,
                userId: Number(formData.userId),
                experienceYears: formData.experienceYears !== ''
                    ? Number(formData.experienceYears)
                    : null
            };

            await nurseService.updateNurse(id, nurseData);

            setSuccess('Nurse information updated successfully!');

            setTimeout(() => {
                navigate(`/nurses/${id}`);
            }, 1200);

        } catch (err) {
            console.error('Update nurse error:', err);
            setError(
                err.response?.data?.message ||
                'Unable to update nurse.'
            );
        } finally {
            setSaving(false);
        }
    };

    const handleReset = () => {
        window.location.reload();
    };

    if (loading) {
        return (
            <div className="nurse-edit-loading">
                <div className="nurse-edit-spinner"></div>
                <h5>Preparing Nurse Profile</h5>
                <p>Please wait...</p>
            </div>
        );
    }

    return (
        <div className={`nurse-edit-page ${visible ? 'nurse-edit-visible' : ''}`}>

            {/* HEADER */}
            <div className="nurse-edit-header nurse-edit-reveal">
                <div>
                    <span className="nurse-edit-overline">
                        MEDCORE HMS / NURSE MANAGEMENT
                    </span>

                    <h2>Edit Nurse Profile</h2>
                    <p>Update professional details and staff information.</p>
                </div>

                <Link to={`/nurses/${id}`} className="nurse-edit-back">
                    <FaArrowLeft /> Back to Details
                </Link>
            </div>

            {/* PROFILE PREVIEW */}
            <div className="nurse-edit-preview nurse-edit-reveal">
                <div className="nurse-edit-avatar">
                    {getInitials(selectedUser)}
                </div>

                <div className="nurse-edit-preview-info">
                    <h4>
                        {selectedUser
                            ? `${selectedUser.firstName || ''} ${selectedUser.lastName || ''}`.trim()
                            : 'Nurse Profile'}
                    </h4>

                    <span>
                        <FaIdBadge /> {formData.nurseCode || 'Nurse Code'}
                    </span>

                    <p>
                        <FaUserNurse /> {formData.specialization || 'Specialization'}
                    </p>
                </div>

                <div className="nurse-edit-preview-label">
                    <FaCheckCircle /> Editing Profile
                </div>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="nurse-edit-form nurse-edit-reveal">

                <div className="nurse-edit-section-title">
                    <div className="nurse-edit-section-icon">
                        <FaUserNurse />
                    </div>

                    <div>
                        <h4>Nurse Information</h4>
                        <p>Update the nurse's registered user and profile.</p>
                    </div>
                </div>

                {error && (
                    <div className="nurse-edit-alert nurse-edit-error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="nurse-edit-alert nurse-edit-success">
                        {success}
                    </div>
                )}

                <div className="nurse-edit-grid">

                    {/* USER */}
                    <div className="nurse-edit-field" style={getFieldStyle(0)}>
                        <label>
                            <FaUserNurse /> Select User *
                        </label>

                        <select
                            name="userId"
                            value={formData.userId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select user</option>

                            {users.map(user => (
                                <option key={user.id} value={user.id}>
                                    {user.firstName} {user.lastName} — {user.email}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* NURSE CODE */}
                    <div className="nurse-edit-field" style={getFieldStyle(1)}>
                        <label><FaIdBadge /> Nurse Code *</label>
                        <input
                            type="text"
                            name="nurseCode"
                            value={formData.nurseCode}
                            onChange={handleChange}
                            placeholder="Enter nurse code"
                            required
                        />
                    </div>

                    {/* QUALIFICATION */}
                    <div className="nurse-edit-field" style={getFieldStyle(2)}>
                        <label><FaGraduationCap /> Qualification</label>
                        <input
                            type="text"
                            name="qualification"
                            value={formData.qualification}
                            onChange={handleChange}
                            placeholder="e.g. B.Sc Nursing"
                        />
                    </div>

                    {/* SPECIALIZATION */}
                    <div className="nurse-edit-field" style={getFieldStyle(3)}>
                        <label><FaStethoscope /> Specialization</label>
                        <input
                            type="text"
                            name="specialization"
                            value={formData.specialization}
                            onChange={handleChange}
                            placeholder="Enter specialization"
                        />
                    </div>

                    {/* EXPERIENCE */}
                    <div className="nurse-edit-field" style={getFieldStyle(4)}>
                        <label><FaBriefcase /> Experience (Years)</label>
                        <input
                            type="number"
                            min="0"
                            name="experienceYears"
                            value={formData.experienceYears}
                            onChange={handleChange}
                            placeholder="Enter years of experience"
                        />
                    </div>

                    {/* JOINING DATE */}
                    <div className="nurse-edit-field" style={getFieldStyle(5)}>
                        <label><FaCalendarAlt /> Joining Date</label>
                        <input
                            type="date"
                            name="joiningDate"
                            value={formData.joiningDate}
                            onChange={handleChange}
                        />
                    </div>

                    {/* SHIFT */}
                    <div className="nurse-edit-field" style={getFieldStyle(6)}>
                        <label><FaClock /> Shift</label>
                        <select
                            name="shift"
                            value={formData.shift}
                            onChange={handleChange}
                        >
                            <option value="">Select shift</option>
                            <option value="MORNING">Morning</option>
                            <option value="EVENING">Evening</option>
                            <option value="NIGHT">Night</option>
                            <option value="ROTATIONAL">Rotational</option>
                        </select>
                    </div>

                    {/* DEPARTMENT */}
                    <div className="nurse-edit-field" style={getFieldStyle(7)}>
                        <label><FaBuilding /> Department</label>
                        <input
                            type="text"
                            name="departmentName"
                            value={formData.departmentName}
                            onChange={handleChange}
                            placeholder="Enter department"
                        />
                    </div>

                </div>

                {/* BUTTONS */}
                <div className="nurse-edit-actions">
                    <button
                        type="submit"
                        className="nurse-edit-save"
                        disabled={saving}
                    >
                        <FaSave />
                        {saving ? 'Updating Profile...' : 'Save Changes'}
                    </button>

                    <button
                        type="button"
                        className="nurse-edit-reset"
                        onClick={handleReset}
                        disabled={saving}
                    >
                        Reset Form
                    </button>

                    <Link
                        to={`/nurses/${id}`}
                        className="nurse-edit-cancel"
                    >
                        Cancel
                    </Link>
                </div>

            </form>

            <div className="nurse-edit-footer nurse-edit-reveal">
                MedCore HMS · Nurse Management System
            </div>

        </div>
    );
}

export default NurseEdit;
