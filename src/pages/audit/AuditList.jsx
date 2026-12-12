
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import {
    FaClipboardList,
    FaPlusCircle,
    FaEdit,
    FaSearch,
    FaSyncAlt,
    FaEye,
    FaShieldAlt,
    FaHistory,
    FaFilter,
    FaDatabase,
    FaTimesCircle
} from 'react-icons/fa';

import auditService from '../../services/auditService';
import './AuditList.css';

function AuditList() {
    const [auditLogs, setAuditLogs] = useState([]);
    const [search, setSearch] = useState('');
    const [actionFilter, setActionFilter] = useState('ALL');
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');

    const loadAuditLogs = async () => {
        try {
            setRefreshing(true);
            setError('');

            const response = await auditService.getAllAuditLogs();

            const data = Array.isArray(response)
                ? response
                : Array.isArray(response?.data)
                    ? response.data
                    : [];

            setAuditLogs(data);
        } catch (err) {
            console.error('Error loading audit logs:', err);

            setError(
                err.response?.data?.message ||
                'Unable to load audit logs. Please try again.'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadAuditLogs();
    }, []);

    const filteredLogs = useMemo(() => {
        let result = [...auditLogs];

        if (search.trim()) {
            const term = search.toLowerCase();

            result = result.filter((log) =>
                [
                    log.id,
                    log.action,
                    log.entity,
                    log.entityId,
                    log.performedBy,
                    log.description,
                    log.ipAddress
                ].some((value) =>
                    String(value ?? '').toLowerCase().includes(term)
                )
            );
        }

        if (actionFilter !== 'ALL') {
            result = result.filter(
                (log) => log.action === actionFilter
            );
        }

        return result;
    }, [auditLogs, search, actionFilter]);

    const createCount = auditLogs.filter(
        (log) => log.action === 'CREATE'
    ).length;

    const updateCount = auditLogs.filter(
        (log) => log.action === 'UPDATE'
    ).length;

    const loginCount = auditLogs.filter(
        (log) => log.action === 'LOGIN'
    ).length;

    const getActionClass = (action) => {
        switch (action) {
            case 'CREATE':
                return 'audit-action-create';
            case 'UPDATE':
                return 'audit-action-update';
            case 'DELETE':
                return 'audit-action-delete';
            case 'LOGIN':
                return 'audit-action-login';
            case 'LOGOUT':
                return 'audit-action-logout';
            default:
                return 'audit-action-default';
        }
    };

    const clearFilters = () => {
        setSearch('');
        setActionFilter('ALL');
    };

    if (loading) {
        return (
            <div className="audit-loading">
                <div className="audit-loader"></div>
                <h4>Loading Audit Management</h4>
                <p>🔐 Preparing your activity records...</p>
            </div>
        );
    }

    return (
        <div className="audit-page">

            {/* HEADER */}
            <div className="audit-hero">
                <div className="audit-hero-content">
                    <div className="audit-hero-icon">
                        <FaShieldAlt />
                    </div>

                    <div>
                        <span className="audit-eyebrow">
                            🔐 SECURITY & MONITORING
                        </span>

                        <h1>Audit Management</h1>

                        <p>
                            Track, monitor and review hospital system activities.
                        </p>
                    </div>
                </div>

                <button
                    className="audit-refresh-btn"
                    onClick={loadAuditLogs}
                    disabled={refreshing}
                >
                    <FaSyncAlt className={refreshing ? 'audit-spin' : ''} />
                    {refreshing ? 'Refreshing...' : 'Refresh Logs'}
                </button>
            </div>

            {/* ERROR */}
            {error && (
                <div className="audit-error">
                    <FaTimesCircle />
                    <span>{error}</span>

                    <button onClick={loadAuditLogs}>
                        Try Again
                    </button>
                </div>
            )}

            {/* STATISTICS */}
            <div className="audit-section-heading">
                <div>
                    <h3>Activity Overview</h3>
                    <p>📊 System activity summary</p>
                </div>
            </div>

            <div className="audit-stats-grid">

                <div className="audit-stat-card stat-blue">
                    <div className="audit-stat-top">
                        <div className="audit-stat-icon">
                            <FaClipboardList />
                        </div>
                        <span>📋 TOTAL</span>
                    </div>

                    <h2>{auditLogs.length}</h2>
                    <p>Total Audit Logs</p>
                    <div className="audit-stat-decoration"></div>
                </div>

                <div className="audit-stat-card stat-green">
                    <div className="audit-stat-top">
                        <div className="audit-stat-icon">
                            <FaPlusCircle />
                        </div>
                        <span>✨ CREATE</span>
                    </div>

                    <h2>{createCount}</h2>
                    <p>Create Actions</p>
                    <div className="audit-stat-decoration"></div>
                </div>

                <div className="audit-stat-card stat-cyan">
                    <div className="audit-stat-top">
                        <div className="audit-stat-icon">
                            <FaEdit />
                        </div>
                        <span>✏️ UPDATE</span>
                    </div>

                    <h2>{updateCount}</h2>
                    <p>Update Actions</p>
                    <div className="audit-stat-decoration"></div>
                </div>

                <div className="audit-stat-card stat-purple">
                    <div className="audit-stat-top">
                        <div className="audit-stat-icon">
                            <FaHistory />
                        </div>
                        <span>🔑 LOGIN</span>
                    </div>

                    <h2>{loginCount}</h2>
                    <p>Login Activities</p>
                    <div className="audit-stat-decoration"></div>
                </div>

            </div>

            {/* FILTER SECTION */}
            <div className="audit-section-heading">
                <div>
                    <h3>System Activity Records</h3>
                    <p>🔎 Find and inspect recorded activities</p>
                </div>
            </div>

            <div className="audit-filter-card">

                <div className="audit-search-box">
                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search ID, action, entity, user or description..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    {search && (
                        <button
                            onClick={() => setSearch('')}
                            title="Clear search"
                        >
                            <FaTimesCircle />
                        </button>
                    )}
                </div>

                <div className="audit-select-box">
                    <FaFilter />

                    <select
                        value={actionFilter}
                        onChange={(e) => setActionFilter(e.target.value)}
                    >
                        <option value="ALL">All Actions</option>
                        <option value="CREATE">CREATE</option>
                        <option value="UPDATE">UPDATE</option>
                        <option value="DELETE">DELETE</option>
                        <option value="LOGIN">LOGIN</option>
                        <option value="LOGOUT">LOGOUT</option>
                    </select>
                </div>

                <button
                    className="audit-clear-btn"
                    onClick={clearFilters}
                >
                    Clear Filters
                </button>
            </div>

            {/* TABLE */}
            <div className="audit-table-card">

                <div className="audit-table-header">
                    <div>
                        <h3>
                            <FaDatabase /> Audit Records
                        </h3>
                        <p>🛡️ Secure system activity history</p>
                    </div>

                    <span className="audit-record-count">
                        {filteredLogs.length} Records
                    </span>
                </div>

                <div className="table-responsive">
                    <table className="audit-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Action</th>
                                <th>Entity</th>
                                <th>Entity ID</th>
                                <th>Performed By</th>
                                <th>Description</th>
                                <th>IP Address</th>
                                <th>Details</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredLogs.length > 0 ? (
                                filteredLogs.map((log, index) => (
                                    <tr
                                        key={log.id}
                                        style={{
                                            animationDelay: `${index * 35}ms`
                                        }}
                                    >
                                        <td>
                                            <span className="audit-id">
                                                #{log.id}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`audit-action-badge ${getActionClass(log.action)}`}>
                                                {log.action || 'UNKNOWN'}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="audit-entity">
                                                {log.entity || '—'}
                                            </span>
                                        </td>

                                        <td>{log.entityId ?? '—'}</td>

                                        <td>
                                            <span className="audit-user">
                                                👤 {log.performedBy || 'System'}
                                            </span>
                                        </td>

                                        <td className="audit-description">
                                            {log.description || 'No description'}
                                        </td>

                                        <td>
                                            <span className="audit-ip">
                                                {log.ipAddress || '—'}
                                            </span>
                                        </td>

                                        <td>
                                            <Link
                                                to={`/audit/${log.id}`}
                                                className="audit-view-btn"
                                            >
                                                <FaEye />
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8">
                                        <div className="audit-empty">
                                            <div>🔍</div>
                                            <h4>No Audit Logs Found</h4>
                                            <p>
                                                Try changing your search or filter.
                                            </p>

                                            <button onClick={clearFilters}>
                                                Clear Filters
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="audit-table-footer">
                    <span>
                        Showing <strong>{filteredLogs.length}</strong> of{' '}
                        <strong>{auditLogs.length}</strong> audit logs
                    </span>

                    <span>🔒 Secure Activity Monitoring</span>
                </div>
            </div>

        </div>
    );
}

export default AuditList;
