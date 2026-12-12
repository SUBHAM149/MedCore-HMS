
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
    FaArrowLeft,
    FaBell,
    FaUser,
    FaTag,
    FaEnvelope,
    FaEnvelopeOpen,
    FaArchive,
    FaCheckCircle,
    FaExclamationCircle,
    FaHospital,
    FaMagic,
    FaClock
} from 'react-icons/fa';

import notificationService from '../../services/notificationService';
import { useNotificationDetailsAnimation } from '../../animations/notificationDetailsAnimation';
import '../../styles/notificationDetails.css';

function NotificationDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [notification, setNotification] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    const { visible, getAnimationStyle } =
        useNotificationDetailsAnimation();

    const loadNotification = async () => {
        try {
            setLoading(true);
            setError('');

            const response =
                await notificationService.getNotificationById(id);

            const data =
                response?.data?.data ??
                response?.data ??
                response;

            setNotification(data);
        } catch (err) {
            console.error('Error loading notification:', err);
            setError(
                err.response?.data?.message ||
                'Failed to load notification.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadNotification();
    }, [id]);

    const handleMarkAsRead = async () => {
        try {
            setActionLoading(true);
            setError('');
            setMessage('');

            await notificationService.markAsRead(id);

            setMessage('🎉 Notification marked as read successfully!');
            await loadNotification();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to mark notification as read.'
            );
        } finally {
            setActionLoading(false);
        }
    };

    const handleArchive = async () => {
        try {
            setActionLoading(true);
            setError('');
            setMessage('');

            await notificationService.archiveNotification(id);

            setMessage('📦 Notification archived successfully!');
            await loadNotification();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to archive notification.'
            );
        } finally {
            setActionLoading(false);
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
            <div className="notification-details-loading">
                <div className="notification-loading-icon">
                    <FaBell />
                </div>
                <h3>Loading Notification...</h3>
                <p>Please wait while we fetch your notification 🔔</p>
            </div>
        );
    }

    if (error && !notification) {
        return (
            <div className="notification-details-error">
                <FaExclamationCircle />
                <h3>Notification Not Found</h3>
                <p>{error}</p>
                <Link to="/notifications" className="notification-back-btn">
                    <FaArrowLeft /> Back to Notifications
                </Link>
            </div>
        );
    }

    if (!notification) {
        return (
            <div className="notification-details-error">
                <FaBell />
                <h3>Notification Not Found</h3>
                <Link to="/notifications" className="notification-back-btn">
                    <FaArrowLeft /> Back to Notifications
                </Link>
            </div>
        );
    }

    return (
        <div className={`notification-details-page ${visible ? 'visible' : ''}`}>

            <div
                className="notification-details-header"
                style={getAnimationStyle(0)}
            >
                <div className="notification-details-heading">
                    <div className="notification-details-heading-icon">
                        <FaHospital />
                    </div>

                    <div>
                        <span className="notification-details-subtitle">
                            MEDCORE HMS • NOTIFICATION CENTER
                        </span>
                        <h2>Notification Details 🔔</h2>
                        <p>View and manage your notification information.</p>
                    </div>
                </div>

                <button
                    className="notification-back-btn"
                    onClick={() => navigate('/notifications')}
                >
                    <FaArrowLeft /> Back to Notifications
                </button>
            </div>

            {message && (
                <div className="notification-details-alert success-alert">
                    <FaCheckCircle />
                    {message}
                </div>
            )}

            {error && (
                <div className="notification-details-alert error-alert">
                    <FaExclamationCircle />
                    {error}
                </div>
            )}

            <div
                className="notification-details-card"
                style={getAnimationStyle(1)}
            >
                <div className="notification-details-card-header">
                    <div className="notification-details-card-icon">
                        <FaBell />
                    </div>

                    <div className="notification-details-title">
                        <span>NOTIFICATION #{notification.id}</span>
                        <h3>{notification.title || 'Untitled Notification'}</h3>
                    </div>

                    <div className={`notification-status status-${(notification.status || 'unknown').toLowerCase()}`}>
                        {getStatusIcon(notification.status)}
                        {notification.status || 'UNKNOWN'}
                    </div>
                </div>

                <div className="notification-details-content">

                    <div className="notification-info-grid">

                        <div className="notification-info-item">
                            <div className="notification-info-icon">
                                <FaTag />
                            </div>
                            <div>
                                <span>Notification ID</span>
                                <strong>#{notification.id}</strong>
                            </div>
                        </div>

                        <div className="notification-info-item">
                            <div className="notification-info-icon">
                                <FaUser />
                            </div>
                            <div>
                                <span>User</span>
                                <strong>
                                    {notification.userName || notification.userId || 'N/A'}
                                </strong>
                            </div>
                        </div>

                        <div className="notification-info-item">
                            <div className="notification-info-icon">
                                <FaTag />
                            </div>
                            <div>
                                <span>Notification Type</span>
                                <strong>{notification.type || 'GENERAL'}</strong>
                            </div>
                        </div>

                        <div className="notification-info-item">
                            <div className="notification-info-icon">
                                <FaClock />
                            </div>
                            <div>
                                <span>Current Status</span>
                                <strong>{notification.status || 'UNKNOWN'}</strong>
                            </div>
                        </div>

                    </div>

                    <div className="notification-message-section">
                        <div className="notification-message-heading">
                            <FaEnvelope />
                            <h4>Notification Message</h4>
                            <span>💬</span>
                        </div>

                        <div className="notification-message-box">
                            {notification.message || 'No message available.'}
                        </div>
                    </div>

                    <div className="notification-details-actions">

                        {notification.status === 'UNREAD' && (
                            <button
                                className="notification-action-btn read-action"
                                onClick={handleMarkAsRead}
                                disabled={actionLoading}
                            >
                                <FaEnvelopeOpen />
                                {actionLoading ? 'Processing...' : 'Mark as Read'}
                            </button>
                        )}

                        {notification.status !== 'ARCHIVED' && (
                            <button
                                className="notification-action-btn archive-action"
                                onClick={handleArchive}
                                disabled={actionLoading}
                            >
                                <FaArchive />
                                {actionLoading ? 'Processing...' : 'Archive Notification'}
                            </button>
                        )}

                        <button
                            className="notification-action-btn back-action"
                            onClick={() => navigate('/notifications')}
                        >
                            <FaArrowLeft />
                            Back to Notifications
                        </button>

                    </div>
                </div>
            </div>

            <div
                className="notification-details-footer"
                style={getAnimationStyle(2)}
            >
                <FaMagic />
                <span>MedCore HMS — Smart Healthcare Notification System 💙</span>
            </div>

        </div>
    );
}

export default NotificationDetails;
