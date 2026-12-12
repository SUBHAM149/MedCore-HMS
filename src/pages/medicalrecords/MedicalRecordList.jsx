
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaFileMedical,
    FaSearch,
    FaSyncAlt,
    FaPlus,
    FaEye,
    FaUser,
    FaUserMd,
    FaCalendarAlt,
    FaHeartbeat,
    FaClipboardList,
    FaCheckCircle,
    FaExclamationCircle,
    FaTimesCircle,
    FaFilter,
    FaUndo
} from 'react-icons/fa';

import medicalRecordService from '../../services/medicalRecordService';
import { useMedicalRecordListAnimation } from '../../animations/medicalRecordListAnimation';
import '../../styles/medicalRecordList.css';

function MedicalRecordList() {
    const [records, setRecords] = useState([]);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const { visible, getItemStyle } =
        useMedicalRecordListAnimation(loading);

    const loadRecords = async () => {
        try {
            setLoading(true);
            setError('');

            const response =
                await medicalRecordService.getAllMedicalRecords();

            const data = response?.data?.data ??
                response?.data ??
                response;

            const list = Array.isArray(data)
                ? data
                : data?.content || data?.records || [];

            setRecords(Array.isArray(list) ? list : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load medical records.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRecords();
    }, []);

    const filteredRecords = useMemo(() => {
        const searchText = search.toLowerCase().trim();

        return records.filter((record) => {
            const matchesSearch =
                String(record.id ?? '').includes(searchText) ||
                (record.recordNumber || '').toLowerCase().includes(searchText) ||
                (record.patientName || '').toLowerCase().includes(searchText) ||
                (record.doctorName || '').toLowerCase().includes(searchText) ||
                (record.diagnosis || '').toLowerCase().includes(searchText) ||
                (record.status || '').toLowerCase().includes(searchText);

            const matchesStatus =
                !statusFilter ||
                (record.status || '').toUpperCase() === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [records, search, statusFilter]);

    const getStatusClass = (status) => {
        const value = (status || '').toUpperCase();

        if (value === 'ACTIVE' || value === 'COMPLETED') {
            return 'active';
        }

        if (value === 'INACTIVE' || value === 'CANCELLED') {
            return 'inactive';
        }

        if (value === 'PENDING') {
            return 'pending';
        }

        return 'default';
    };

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

    const activeRecords = records.filter((record) =>
        ['ACTIVE', 'COMPLETED'].includes((record.status || '').toUpperCase())
    ).length;

    const pendingRecords = records.filter((record) =>
        (record.status || '').toUpperCase() === 'PENDING'
    ).length;

    const inactiveRecords = records.filter((record) =>
        ['INACTIVE', 'CANCELLED'].includes((record.status || '').toUpperCase())
    ).length;

    const resetFilters = () => {
        setSearch('');
        setStatusFilter('');
    };

    if (loading) {
        return (
            <div className="medical-record-list-page">
                <div className="medical-record-list-loading">
                    <div className="medical-record-list-spinner"></div>
                    <h4>Loading Medical Records...</h4>
                    <p>Preparing your medical records dashboard 🩺</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`medical-record-list-page ${visible ? 'visible' : ''}`}>
            <div className="medical-record-list-container">

                {/* Header */}
                <div
                    className="medical-record-list-header"
                    style={getItemStyle(0)}
                >
                    <div className="medical-record-list-title">
                        <div className="medical-record-list-main-icon">
                            <FaFileMedical />
                        </div>

                        <div>
                            <span className="medical-record-list-eyebrow">
                                🏥 MEDCORE HMS
                            </span>
                            <h2>Medical Records</h2>
                            <p>Manage and monitor patient medical records 📋</p>
                        </div>
                    </div>

                    <div className="medical-record-list-header-actions">
                        <button
                            className="medical-record-list-btn refresh"
                            onClick={loadRecords}
                            disabled={loading}
                        >
                            <FaSyncAlt /> Refresh
                        </button>

                        <Link
                            to="/medical-records/create"
                            className="medical-record-list-btn create"
                        >
                            <FaPlus /> Create Record
                        </Link>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="medical-record-list-error">
                        <FaExclamationCircle /> {error}
                        <button onClick={loadRecords}>Try Again</button>
                    </div>
                )}

                {/* Statistics */}
                <div
                    className="medical-record-list-stats"
                    style={getItemStyle(1)}
                >
                    <div className="medical-record-stat-card">
                        <div className="medical-record-stat-icon blue">
                            <FaFileMedical />
                        </div>
                        <div>
                            <span>Total Records</span>
                            <h3>{records.length}</h3>
                            <small>📋 All medical records</small>
                        </div>
                    </div>

                    <div className="medical-record-stat-card">
                        <div className="medical-record-stat-icon green">
                            <FaCheckCircle />
                        </div>
                        <div>
                            <span>Active / Completed</span>
                            <h3>{activeRecords}</h3>
                            <small>✅ Available records</small>
                        </div>
                    </div>

                    <div className="medical-record-stat-card">
                        <div className="medical-record-stat-icon orange">
                            <FaExclamationCircle />
                        </div>
                        <div>
                            <span>Pending</span>
                            <h3>{pendingRecords}</h3>
                            <small>⏳ Awaiting completion</small>
                        </div>
                    </div>

                    <div className="medical-record-stat-card">
                        <div className="medical-record-stat-icon red">
                            <FaTimesCircle />
                        </div>
                        <div>
                            <span>Inactive / Cancelled</span>
                            <h3>{inactiveRecords}</h3>
                            <small>📁 Closed records</small>
                        </div>
                    </div>
                </div>

                {/* Search and Filters */}
                <div
                    className="medical-record-list-filter-card"
                    style={getItemStyle(2)}
                >
                    <div className="medical-record-list-filter-heading">
                        <FaFilter />
                        <h4>🔎 Search & Filter Records</h4>
                    </div>

                    <div className="medical-record-list-filter-controls">
                        <div className="medical-record-search-box">
                            <FaSearch />
                            <input
                                type="text"
                                placeholder="Search record, patient, doctor or diagnosis..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">All Statuses</option>
                            <option value="ACTIVE">Active</option>
                            <option value="COMPLETED">Completed</option>
                            <option value="PENDING">Pending</option>
                            <option value="INACTIVE">Inactive</option>
                            <option value="CANCELLED">Cancelled</option>
                        </select>

                        <button
                            className="medical-record-list-btn reset"
                            onClick={resetFilters}
                        >
                            <FaUndo /> Reset
                        </button>
                    </div>

                    <div className="medical-record-list-result-count">
                        Showing <strong>{filteredRecords.length}</strong> of{' '}
                        <strong>{records.length}</strong> records
                    </div>
                </div>

                {/* Table */}
                <div
                    className="medical-record-list-table-card"
                    style={getItemStyle(3)}
                >
                    <div className="medical-record-list-table-heading">
                        <div>
                            <FaClipboardList />
                            <h4>📑 Medical Records Directory</h4>
                        </div>
                        <span>{filteredRecords.length} Results</span>
                    </div>

                    <div className="medical-record-list-table-wrapper">
                        <table className="medical-record-list-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Record Number</th>
                                    <th>Patient</th>
                                    <th>Doctor</th>
                                    <th>Record Date</th>
                                    <th>Diagnosis</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredRecords.length > 0 ? (
                                    filteredRecords.map((record, index) => (
                                        <tr
                                            key={record.id}
                                            style={getItemStyle(index + 4)}
                                        >
                                            <td>#{record.id}</td>

                                            <td>
                                                <span className="medical-record-number">
                                                    {record.recordNumber || 'N/A'}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="medical-record-person">
                                                    <FaUser />
                                                    <span>
                                                        {record.patientName ||
                                                            `Patient ${record.patientId ?? 'N/A'}`}
                                                    </span>
                                                </div>
                                            </td>

                                            <td>
                                                <div className="medical-record-person">
                                                    <FaUserMd />
                                                    <span>
                                                        {record.doctorName ||
                                                            `Doctor ${record.doctorId ?? 'N/A'}`}
                                                    </span>
                                                </div>
                                            </td>

                                            <td>
                                                <span className="medical-record-date">
                                                    <FaCalendarAlt />
                                                    {formatDate(record.recordDate || record.date)}
                                                </span>
                                            </td>

                                            <td className="medical-record-diagnosis">
                                                {record.diagnosis || 'Not recorded'}
                                            </td>

                                            <td>
                                                <span className={`medical-record-status ${getStatusClass(record.status)}`}>
                                                    {record.status || 'N/A'}
                                                </span>
                                            </td>

                                            <td>
                                                <Link
                                                    to={`/medical-records/${record.id}`}
                                                    className="medical-record-view-btn"
                                                >
                                                    <FaEye /> View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8">
                                            <div className="medical-record-list-empty">
                                                <FaFileMedical />
                                                <h5>No Medical Records Found</h5>
                                                <p>Try changing your search or filters 🔍</p>
                                                <button onClick={resetFilters}>
                                                    Reset Filters
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="medical-record-list-footer">
                    <FaHeartbeat />
                    <span>MedCore HMS • Secure Patient Medical Records 🔒</span>
                </div>

            </div>
        </div>
    );
}

export default MedicalRecordList;
