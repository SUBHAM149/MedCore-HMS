
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import nurseService from '../../services/nurseService';
import '../../styles/nurse.css';
import { useNurseAnimation } from '../../animations/nurseAnimation';

function NurseList() {
    const [nurses, setNurses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    const visible = useNurseAnimation(loading);

    const fetchNurses = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await nurseService.getAllNurses();

            const nurseList = Array.isArray(data)
                ? data
                : Array.isArray(data?.data)
                    ? data.data
                    : [];

            setNurses(nurseList);

        } catch (err) {
            console.error('Fetch nurses error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to load nurses.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNurses();
    }, []);

    const filteredNurses = nurses.filter((nurse) => {
        const searchValue = search.toLowerCase().trim();

        const fullName =
            `${nurse.firstName || ''} ${nurse.lastName || ''}`
                .toLowerCase();

        return (
            fullName.includes(searchValue) ||
            (nurse.nurseCode || '').toLowerCase().includes(searchValue) ||
            (nurse.email || '').toLowerCase().includes(searchValue) ||
            (nurse.departmentName || '').toLowerCase().includes(searchValue)
        );
    });

    const departmentCount = new Set(
        nurses.map(nurse => nurse.departmentName).filter(Boolean)
    ).size;

    const specializationCount = new Set(
        nurses.map(nurse => nurse.specialization).filter(Boolean)
    ).size;

    if (loading) {
        return (
            <div className="nurse-page nurse-loading">
                <div className="spinner-border text-info" />
                <p className="mt-3">Loading nurses...</p>
            </div>
        );
    }

    return (
        <div className={`container-fluid nurse-page nurse-reveal ${visible ? 'nurse-visible' : ''}`}>

            {/* PAGE HEADER */}
            <div className="nurse-header d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                <div>
                    <h2>Nurse Management</h2>
                    <p className="mb-0">
                        Manage hospital nursing staff and their information.
                    </p>
                </div>

                <div className="d-flex flex-wrap gap-2">
                    <button
                        type="button"
                        className="nurse-refresh-btn"
                        onClick={fetchNurses}
                        disabled={loading}
                    >
                        Refresh
                    </button>

                    <Link
                        to="/nurses/register"
                        className="btn nurse-register-btn"
                    >
                        + Register Nurse
                    </Link>
                </div>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
                <div className="alert alert-danger nurse-error">
                    {error}

                    <button
                        className="btn btn-sm btn-outline-danger ms-3"
                        onClick={fetchNurses}
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* STATISTICS */}
            <div className="row g-3 mb-4">

                <div className="col-md-4">
                    <div className="nurse-stat-card">
                        <div className="nurse-stat-label">
                            Total Nurses
                        </div>

                        <div className="nurse-stat-value">
                            {nurses.length}
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="nurse-stat-card">
                        <div className="nurse-stat-label">
                            Departments
                        </div>

                        <div className="nurse-stat-value">
                            {departmentCount}
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="nurse-stat-card">
                        <div className="nurse-stat-label">
                            Specializations
                        </div>

                        <div className="nurse-stat-value">
                            {specializationCount}
                        </div>
                    </div>
                </div>

            </div>

            {/* NURSE RECORDS */}
            <div className="nurse-card">

                <div className="nurse-card-body">

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                        <h5 className="nurse-record-title mb-0">
                            Nurse Records
                        </h5>

                        <input
                            type="search"
                            className="form-control nurse-search"
                            placeholder="Search nurses..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <div className="table-responsive">

                        <table className="table table-hover align-middle nurse-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nurse Code</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Qualification</th>
                                    <th>Department</th>
                                    <th>Shift</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredNurses.length > 0 ? (

                                    filteredNurses.map((nurse) => (

                                        <tr key={nurse.id}>

                                            <td>{nurse.id}</td>

                                            <td>
                                                <span className="nurse-code-badge">
                                                    {nurse.nurseCode || '-'}
                                                </span>
                                            </td>

                                            <td>
                                                {`${nurse.firstName || ''} ${nurse.lastName || ''}`.trim() || '-'}
                                            </td>

                                            <td>{nurse.email || '-'}</td>

                                            <td>{nurse.phoneNumber || '-'}</td>

                                            <td>{nurse.qualification || '-'}</td>

                                            <td>{nurse.departmentName || '-'}</td>

                                            <td>{nurse.shift || '-'}</td>

                                            <td>
                                                <Link
                                                    to={`/nurses/${nurse.id}`}
                                                    className="nurse-view-btn"
                                                >
                                                    View
                                                </Link>
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="9" className="nurse-empty">
                                            {search
                                                ? 'No matching nurses found.'
                                                : 'No nurse records available.'}
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default NurseList;
