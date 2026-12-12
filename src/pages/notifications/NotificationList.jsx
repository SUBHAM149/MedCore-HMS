
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaBell,
    FaSearch,
    FaSyncAlt,
    FaEnvelope,
    FaEnvelopeOpen,
    FaArchive,
    FaEye,
    FaInbox,
    FaFilter,
    FaCheckCircle,
    FaExclamationCircle,
    FaHospital,
    FaArrowRight,
    FaTimesCircle,
    FaMagic,
    FaRegClock
} from 'react-icons/fa';

import notificationService from '../../services/notificationService';
import { useNotificationListAnimation } from '../../animations/notificationListAnimation';
import '../../styles/notificationList.css';

function NotificationList() {
    const [notifications, setNotifications] = useState([]);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');

    const { getAnimationStyle } = useNotificationListAnimation();

    const loadNotifications = async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError('');

            const response = await notificationService.getAllNotifications();

            const data = Array.isArray(response)
                ? response
                : Array.isArray(response?.data)
                    ? response.data
                    : Array.isArray(response?.data?.data)
                        ? response.data.data
                        : [];

            setNotifications(data);
        } catch (err) {
            console.error('Error loading notifications:', err);
            setError(
                err.response?.data?.message ||
                'Failed to load notifications.'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadNotifications();
    }, []);

    const filteredNotifications = useMemo(() => {
        let result = [...notifications];

        if (search.trim()) {
            const term = search.toLowerCase();

            result = result.filter((notification) =>
                [
                    notification.id,
                    notification.title,
                    notification.message,
                    notification.type,
                    notification.userName,
                    notification.status
                ].some((value) =>
                    String(value ?? '').toLowerCase().includes(term)
                )
            );
        }

        if (statusFilter !== 'ALL') {
            result = result.filter(
                (notification) => notification.status === statusFilter
            );
        }

        return result;
    }, [notifications, search, statusFilter]);

    const unreadCount = notifications.filter(
        (n) => n.status === 'UNREAD'
    ).length;

    const readCount = notifications.filter(
        (n) => n.status === 'READ'
    ).length;

    const archivedCount = notifications.filter(
        (n) => n.status === 'ARCHIVED'
    ).length;

    const getStatusClass = (status) => {
        switch (status) {
            case 'UNREAD':
                return 'unread';
            case 'READ':
                return 'read';
            case 'ARCHIVED':
                return 'archived';
            default:
                return 'default';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'UNREAD':
                return <FaEnvelope />;
            case 'READ':
                return <FaEnvelopeOpen />;
            case 'ARCHIVED':
                return <FaArchive />;
            default:
                return <FaBell />;
        }
    };

    if (loading) {
        return (
            <div className="notification-list-loading">
                <div className="notification-loading-icon">🔔</div>
                <div className="notification-list-spinner"></div>
                <h4>Loading Notifications... ✨</h4>
                <p>🏥 Preparing your MedCore updates. Please wait!</p>
            </div>
        );
    }

    return (
        <div className="notification-list-page">
            <div className="notification-list-container">

                {/* HERO HEADER */}
                <div
                    className="notification-list-header"
                    style={getAnimationStyle(0)}
                >
                    <div className="notification-list-heading">
                        <div className="notification-list-icon">
                            <FaBell />
                            <span className="notification-icon-dot"></span>
                        </div>

                        <div>
                            <span className="notification-list-eyebrow">
                                🏥 MEDCORE HMS • SMART ALERT CENTER
                            </span>

                            <h2>
                                Notification Center
                                <span className="notification-heading-emoji"> 🔔✨</span>
                            </h2>

                            <p>
                                📢 Stay connected with every hospital update!
                                💙
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="notification-refresh-btn"
                        onClick={() => loadNotifications(true)}
                        disabled={refreshing}
                    >
                        <FaSyncAlt className={refreshing ? 'refresh-spin' : ''} />
                        {refreshing ? 'Refreshing...' : '🔄 Refresh Updates'}
                    </button>
                </div>

                {/* ERROR */}
                {error && (
                    <div className="notification-error">
                        <FaExclamationCircle />
                        <span>{error}</span>

                        <button
                            type="button"
                            onClick={() => loadNotifications(true)}
                        >
                            🔁 Retry
                        </button>
                    </div>
                )}

                {/* STATISTICS */}
                <div
                    className="notification-stats-grid"
                    style={getAnimationStyle(1)}
                >
                    <div className="notification-stat-card total">
                        <div className="notification-stat-icon">
                            <FaInbox />
                        </div>

                        <div>
                            <span>📊 Total Notifications</span>
                            <h3>{notifications.length}</h3>
                            <small>🌐 All hospital updates</small>
                        </div>

                        <span className="notification-card-emoji">📬</span>
                    </div>

                    <div className="notification-stat-card unread">
                        <div className="notification-stat-icon">
                            <FaEnvelope />
                        </div>

                        <div>
                            <span>🔔 Unread Notifications</span>
                            <h3>{unreadCount}</h3>
                            <small>📩 Awaiting attention</small>
                        </div>

                        <span className="notification-card-emoji">💌</span>
                    </div>

                    <div className="notification-stat-card read">
                        <div className="notification-stat-icon">
                            <FaCheckCircle />
                        </div>

                        <div>
                            <span>✅ Read Notifications</span>
                            <h3>{readCount}</h3>
                            <small>📖 Successfully reviewed</small>
                        </div>

                        <span className="notification-card-emoji">🎯</span>
                    </div>

                    <div className="notification-stat-card archived">
                        <div className="notification-stat-icon">
                            <FaArchive />
                        </div>

                        <div>
                            <span>🗂️ Archived</span>
                            <h3>{archivedCount}</h3>
                            <small>📦 Stored updates</small>
                        </div>

                        <span className="notification-card-emoji">🗃️</span>
                    </div>
                </div>

                {/* FILTER SECTION */}
                <div
                    className="notification-filter-card"
                    style={getAnimationStyle(2)}
                >
                    <div className="notification-filter-heading">
                        <FaFilter />
                        <h4>🔍 Find Your Notifications</h4>
                        <span>✨ Smart Search</span>
                    </div>

                    <div className="notification-filter-controls">
                        <div className="notification-search-box">
                            <FaSearch />

                            <input
                                type="text"
                                placeholder="🔎 Search title, message, user or type..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                            {search && (
                                <button
                                    type="button"
                                    className="notification-clear-search"
                                    onClick={() => setSearch('')}
                                    aria-label="Clear search"
                                >
                                    <FaTimesCircle />
                                </button>
                            )}
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="notification-status-select"
                        >
                            <option value="ALL">🌐 All Statuses</option>
                            <option value="UNREAD">📩 Unread</option>
                            <option value="READ">✅ Read</option>
                            <option value="ARCHIVED">🗂️ Archived</option>
                        </select>
                    </div>

                    <div className="notification-filter-summary">
                        <FaMagic />
                        Showing {filteredNotifications.length} matching updates 🎯
                    </div>
                </div>

                {/* TABLE SECTION */}
                <div
                    className="notification-table-card"
                    style={getAnimationStyle(3)}
                >
                    <div className="notification-table-header">
                        <div>
                            <h4>
                                <FaHospital />
                                🚀 All Hospital Notifications
                            </h4>

                            <p>
                                💬 Your latest updates, alerts and reminders.
                            </p>
                        </div>

                        <span className="notification-result-count">
                            ✨ {filteredNotifications.length} Results
                        </span>
                    </div>

                    <div className="notification-table-wrapper">
                        <table className="notification-table">
                            <thead>
                                <tr>
                                    <th>🆔 ID</th>
                                    <th>🔔 Notification</th>
                                    <th>💬 Message</th>
                                    <th>👤 User</th>
                                    <th>🏷️ Type</th>
                                    <th>📌 Status</th>
                                    <th>⚡ Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredNotifications.length > 0 ? (
                                    filteredNotifications.map((notification, index) => (
                                        <tr
                                            key={notification.id}
                                            className="notification-row"
                                            style={getAnimationStyle(index + 4)}
                                        >
                                            <td>
                                                <span className="notification-id">
                                                    #{notification.id}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="notification-title-cell">
                                                    <span className="notification-row-icon">
                                                        🔔
                                                    </span>

                                                    <strong>
                                                        {notification.title || 'Untitled'}
                                                    </strong>
                                                </div>
                                            </td>

                                            <td className="notification-message">
                                                {notification.message || '💭 No message'}
                                            </td>

                                            <td>
                                                👤 {notification.userName ||
                                                    notification.userId || 'System'}
                                            </td>

                                            <td>
                                                <span className="notification-type">
                                                    🏷️ {notification.type || 'GENERAL'}
                                                </span>
                                            </td>

                                            <td>
                                                <span className={`notification-status-badge ${getStatusClass(notification.status)}`}>
                                                    {getStatusIcon(notification.status)}
                                                    {notification.status === 'UNREAD'
                                                        ? ' 📩 UNREAD'
                                                        : notification.status === 'READ'
                                                            ? ' ✅ READ'
                                                            : notification.status === 'ARCHIVED'
                                                                ? ' 🗂️ ARCHIVED'
                                                                : ' 🔔 UNKNOWN'}
                                                </span>
                                            </td>

                                            <td>
                                                <Link
                                                    to={`/notifications/${notification.id}`}
                                                    className="notification-view-btn"
                                                >
                                                    <FaEye /> 👀 View
                                                    <FaArrowRight className="notification-arrow" />
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7">
                                            <div className="notification-empty">
                                                <div className="notification-empty-emoji">
                                                    🔕
                                                </div>

                                                <h4>
                                                    Oops! No Notifications Found 😕
                                                </h4>

                                                <p>
                                                    💭 Try another search or clear your filters.
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSearch('');
                                                        setStatusFilter('ALL');
                                                    }}
                                                >
                                                    🔄 Clear All Filters
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="notification-table-footer">
                        <span>
                            <FaInbox /> 📋 Showing{' '}
                            <strong>{filteredNotifications.length}</strong> of{' '}
                            <strong>{notifications.length}</strong> notifications
                        </span>

                        <span>💙 Powered by MedCore HMS</span>
                    </div>
                </div>

                {/* FOOTER MESSAGE */}
                <div
                    className="notification-footer-message"
                    style={getAnimationStyle(4)}
                >
                    <span>💙</span>
                    <p>
                        Your hospital updates are always within reach!
                    </p>
                    <span>🏥✨</span>
                </div>

            </div>
        </div>
    );
}

export default NotificationList;
