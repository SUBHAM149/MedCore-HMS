import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    FaUserNurse,
    FaArrowLeft,
    FaUser,
    FaIdBadge,
    FaGraduationCap,
    FaStethoscope,
    FaBriefcase,
    FaCalendarAlt,
    FaClock,
    FaBuilding,
    FaSave,
    FaCheckCircle,
    FaUserPlus,
    FaTimes
} from 'react-icons/fa';

import nurseService from '../../services/nurseService';
import userService from '../../services/userService';
import '../../styles/nurseRegistration.css';
import { useNurseRegistrationAnimation } from '../../animations/nurseRegistrationAnimation';

function NurseRegistration() {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loadingUsers, setLoadingUsers] = useState(true);
    const [saving, setSaving] = useState(false);
    const [creatingUser, setCreatingUser] = useState(false);
    const [showNewUserForm, setShowNewUserForm] = useState(false);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [newUser, setNewUser] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        password: ''
    });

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
        useNurseRegistrationAnimation(loadingUsers);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await userService.getAllUsers();
            const data = response?.data?.data ?? response?.data ?? response;

            setUsers(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error('Fetch users error:', err);
            setError(
                err.response?.data?.message ||
                'Unable to load users. Please check your backend.'
            );
        } finally {
            setLoadingUsers(false);
        }
    };

    const selectedUser = users.find(
        user => String(user.id) === String(formData.userId)
    );

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));

        setError('');
        setSuccess('');
    };

    const handleNewUserChange = (e) => {
        const { name, value } = e.target;

        setNewUser(previous => ({
            ...previous,
            [name]: value
        }));

        setError('');
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();

        try {
            setCreatingUser(true);
            setError('');
            setSuccess('');

            const userData = {
                ...newUser,
                roleName: 'NURSE'
            };

            const response = await userService.createUser(userData);

            let createdUser =
                response?.user ??
                response?.data?.user ??
                response?.data ??
                response;

            // If the API response does not contain the new user ID,
            // reload users and find the account by email.
            if (!createdUser?.id) {
                const refreshedUsers = await userService.getAllUsers();
                const userList = Array.isArray(refreshedUsers)
                    ? refreshedUsers
                    : [];

                createdUser = userList.find(
                    user =>
                        user.email?.toLowerCase() ===
                        newUser.email.toLowerCase()
                );

                if (!createdUser?.id) {
                    throw new Error(
                        'User created, but could not retrieve the user ID.'
                    );
                }

                setUsers(userList);
            } else {
                setUsers(previous => [
                    ...previous.filter(user => user.id !== createdUser.id),
                    createdUser
                ]);
            }

            setFormData(previous => ({
                ...previous,
                userId: String(createdUser.id)
            }));

            setNewUser({
                firstName: '',
                lastName: '',
                email: '',
                phoneNumber: '',
                password: ''
            });

            setShowNewUserForm(false);
            setSuccess('New nurse user account created and selected!');
        } catch (err) {
            console.error('Create user error:', err);

            setError(
                err.response?.data?.message ||
                err.message ||
                'Unable to create nurse user account.'
            );
        } finally {
            setCreatingUser(false);
        }
    };

    const handleReset = () => {
        setFormData({
            userId: '',
            nurseCode: '',
            qualification: '',
            specialization: '',
            experienceYears: '',
            joiningDate: '',
            shift: '',
            departmentName: ''
        });

        setError('');
        setSuccess('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.userId) {
            setError('Please select or create a user.');
            return;
        }

        try {
            setSaving(true);
            setError('');
            setSuccess('');

            const nurseData = {
                ...formData,
                userId: Number(formData.userId),
                experienceYears: formData.experienceYears
                    ? Number(formData.experienceYears)
                    : null
            };

            await nurseService.createNurse(nurseData);

            setSuccess('Nurse registered successfully!');

            setTimeout(() => {
                navigate('/nurses');
            }, 1200);
        } catch (err) {
            console.error('Nurse registration error:', err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.data?.message ||
                'Nurse registration failed.'
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className={`nurse-registration-page ${visible ? 'nurse-registration-visible' : ''}`}>

            {/* HEADER */}
            <div className="nurse-registration-header nurse-registration-reveal">
                <div>
                    <span className="nurse-registration-overline">
                        MEDCORE HMS / NURSE MANAGEMENT
                    </span>

                    <h2>Register New Nurse</h2>

                    <p>
                        Add a healthcare professional to your hospital team.
                    </p>
                </div>

                <Link to="/nurses" className="nurse-registration-back">
                    <FaArrowLeft /> Back to Nurses
                </Link>
            </div>

            {/* LIVE PROFILE PREVIEW */}
            <div className="nurse-registration-preview nurse-registration-reveal">
                <div className="nurse-registration-avatar">
                    {getInitials(selectedUser)}
                </div>

                <div className="nurse-registration-preview-info">
                    <h4>
                        {selectedUser
                            ? `${selectedUser.firstName || ''} ${selectedUser.lastName || ''}`.trim()
                            : 'New Nurse Profile'}
                    </h4>

                    <span>
                        <FaIdBadge /> {formData.nurseCode || 'Nurse Code'}
                    </span>

                    <p>
                        <FaStethoscope /> {formData.specialization || 'Specialization'}
                    </p>
                </div>

                <div className="nurse-registration-preview-status">
                    <FaCheckCircle /> New Registration
                </div>
            </div>

            {/* MAIN FORM */}
            <form
                onSubmit={handleSubmit}
                className="nurse-registration-form nurse-registration-reveal"
            >
                <div className="nurse-registration-section-heading">
                    <div className="nurse-registration-section-icon">
                        <FaUserNurse />
                    </div>

                    <div>
                        <h4>Nurse Information</h4>
                        <p>Enter the personal and professional information.</p>
                    </div>
                </div>

                {error && (
                    <div className="nurse-registration-alert nurse-registration-error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="nurse-registration-alert nurse-registration-success">
                        {success}
                    </div>
                )}

                {/* PERSONAL INFORMATION */}
                <div className="nurse-registration-subheading">
                    <FaUser /> Personal Information
                </div>

                <div className="nurse-registration-grid">

                    <div className="nurse-registration-field" style={getFieldStyle(0)}>
                        <label>
                            <FaUserNurse /> Select User *
                        </label>

                        <select
                            name="userId"
                            value={formData.userId}
                            onChange={handleChange}
                            required
                            disabled={loadingUsers || saving}
                        >
                            <option value="">
                                {loadingUsers ? 'Loading users...' : 'Select a user'}
                            </option>

                            {users.map(user => (
                                <option key={user.id} value={user.id}>
                                    {user.firstName} {user.lastName} — {user.email}
                                </option>
                            ))}
                        </select>

                        <button
                            type="button"
                            className="nurse-registration-reset nurse-new-user-toggle"
                            onClick={() => {
                                setShowNewUserForm(!showNewUserForm);
                                setError('');
                            }}
                        >
                            {showNewUserForm ? <FaTimes /> : <FaUserPlus />}
                            {showNewUserForm ? 'Cancel New User' : 'Create New User'}
                        </button>
                    </div>

                    <div className="nurse-registration-field" style={getFieldStyle(1)}>
                        <label>
                            <FaIdBadge /> Nurse Code *
                        </label>

                        <input
                            type="text"
                            name="nurseCode"
                            value={formData.nurseCode}
                            onChange={handleChange}
                            placeholder="e.g. NUR-1002"
                            required
                        />
                    </div>
                </div>

                {/* CREATE NEW USER */}
                {showNewUserForm && (
                    <div className="nurse-new-user-panel">
                        <div className="nurse-registration-subheading">
                            <FaUserPlus /> Create Nurse User Account
                        </div>

                        <div className="nurse-registration-grid">

                            <div className="nurse-registration-field">
                                <label>First Name *</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={newUser.firstName}
                                    onChange={handleNewUserChange}
                                    placeholder="Enter first name"
                                    required
                                />
                            </div>

                            <div className="nurse-registration-field">
                                <label>Last Name *</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={newUser.lastName}
                                    onChange={handleNewUserChange}
                                    placeholder="Enter last name"
                                    required
                                />
                            </div>

                            <div className="nurse-registration-field">
                                <label>Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={newUser.email}
                                    onChange={handleNewUserChange}
                                    placeholder="nurse@example.com"
                                    required
                                />
                            </div>

                            <div className="nurse-registration-field">
                                <label>Phone Number *</label>
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    value={newUser.phoneNumber}
                                    onChange={handleNewUserChange}
                                    placeholder="Enter phone number"
                                    required
                                />
                            </div>

                            <div className="nurse-registration-field">
                                <label>Password *</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={newUser.password}
                                    onChange={handleNewUserChange}
                                    placeholder="Create password"
                                    required
                                    minLength="6"
                                />
                            </div>
                        </div>

                        <button
                            type="button"
                            className="nurse-registration-submit"
                            onClick={handleCreateUser}
                            disabled={creatingUser}
                        >
                            <FaUserPlus />
                            {creatingUser ? 'Creating User...' : 'Create User Account'}
                        </button>

                        <small className="nurse-registration-hint">
                            The NURSE role will be assigned automatically.
                        </small>
                    </div>
                )}

                {/* SELECTED USER */}
                {selectedUser && (
                    <div className="nurse-registration-user-card">
                        <div className="nurse-registration-user-icon">
                            <FaCheckCircle />
                        </div>

                        <div>
                            <h5>Selected User</h5>

                            <p>
                                <strong>Name:</strong> {selectedUser.firstName} {selectedUser.lastName}
                            </p>

                            <p>
                                <strong>Email:</strong> {selectedUser.email}
                            </p>

                            <p>
                                <strong>Phone:</strong> {selectedUser.phoneNumber || 'Not available'}
                            </p>

                            <p>
                                <strong>User ID:</strong> {selectedUser.id}
                            </p>
                        </div>
                    </div>
                )}

                {/* PROFESSIONAL INFORMATION */}
                <div className="nurse-registration-subheading">
                    <FaBriefcase /> Professional Information
                </div>

                <div className="nurse-registration-grid">

                    <div className="nurse-registration-field" style={getFieldStyle(2)}>
                        <label><FaGraduationCap /> Qualification</label>
                        <input
                            type="text"
                            name="qualification"
                            value={formData.qualification}
                            onChange={handleChange}
                            placeholder="e.g. B.Sc Nursing"
                        />
                    </div>

                    <div className="nurse-registration-field" style={getFieldStyle(3)}>
                        <label><FaStethoscope /> Specialization</label>
                        <input
                            type="text"
                            name="specialization"
                            value={formData.specialization}
                            onChange={handleChange}
                            placeholder="Enter specialization"
                        />
                    </div>

                    <div className="nurse-registration-field" style={getFieldStyle(4)}>
                        <label><FaBriefcase /> Experience (Years)</label>
                        <input
                            type="number"
                            min="0"
                            name="experienceYears"
                            value={formData.experienceYears}
                            onChange={handleChange}
                            placeholder="Enter experience"
                        />
                    </div>

                    <div className="nurse-registration-field" style={getFieldStyle(5)}>
                        <label><FaCalendarAlt /> Joining Date</label>
                        <input
                            type="date"
                            name="joiningDate"
                            value={formData.joiningDate}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="nurse-registration-field" style={getFieldStyle(6)}>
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

                    <div className="nurse-registration-field" style={getFieldStyle(7)}>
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

                {/* ACTIONS */}
                <div className="nurse-registration-actions">
                    <button
                        type="submit"
                        className="nurse-registration-submit"
                        disabled={saving || loadingUsers || !formData.userId}
                    >
                        <FaSave />
                        {saving ? 'Registering Nurse...' : 'Register Nurse'}
                    </button>

                    <button
                        type="button"
                        className="nurse-registration-reset"
                        onClick={handleReset}
                        disabled={saving}
                    >
                        Reset Form
                    </button>

                    <Link to="/nurses" className="nurse-registration-cancel">
                        Cancel
                    </Link>
                </div>
            </form>

            <div className="nurse-registration-footer nurse-registration-reveal">
                MedCore HMS · Nurse Management System
            </div>
        </div>
    );
}

export default NurseRegistration;