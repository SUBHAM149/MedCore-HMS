
import '../../styles/analytics.css';

import { useEffect, useState } from 'react';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from 'recharts';

import authService from '../../services/authService';
import analyticsService from '../../services/analyticsService';

import {
    useAnimatedNumber,
    useAnalyticsReveal
} from '../../animations/analyticsAnimation';

function AnimatedStat({ value }) {
    const animatedValue = useAnimatedNumber(Number(value) || 0);

    return <>{animatedValue.toLocaleString('en-IN')}</>;
}

function AnalyticsDashboard() {
    const [dashboard, setDashboard] = useState({});
    const [appointmentReport, setAppointmentReport] = useState({});
    const [billingReport, setBillingReport] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [staffName, setStaffName] = useState('');

    useEffect(() => {
        const loadStaffName = async () => {
            try {
                const user = await authService.getCurrentUser();

                const fullName =
                    `${user.firstName || ''} ${user.lastName || ''}`.trim();

                setStaffName(fullName || user.email || 'Staff Member');
            } catch {
                const storedUser = JSON.parse(
                    localStorage.getItem('medcore_user') || '{}'
                );

                setStaffName(storedUser.email || 'Staff Member');
            }
        };

        loadStaffName();
    }, []);

    useAnalyticsReveal(loading);

    const loadAnalytics = async () => {
        try {
            setLoading(true);
            setError('');

            const results = await Promise.allSettled([
                analyticsService.getDashboard(),
                analyticsService.getAppointmentReport(),
                analyticsService.getBillingReport()
            ]);

            if (results[0].status === 'fulfilled') {
                setDashboard(results[0].value?.data ?? results[0].value ?? {});
            }

            if (results[1].status === 'fulfilled') {
                setAppointmentReport(results[1].value?.data ?? results[1].value ?? {});
            }

            if (results[2].status === 'fulfilled') {
                setBillingReport(results[2].value?.data ?? results[2].value ?? {});
            }

            if (results.every(result => result.status === 'rejected')) {
                setError('Unable to load analytics. Please try again.');
            }
        } catch {
            setError('Something went wrong while loading analytics.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAnalytics();
    }, []);

    const formatCurrency = (amount) =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 2
        }).format(Number(amount || 0));

    const stats = [
        {
            title: 'Total Patients',
            value: dashboard.totalPatients ?? 0,
            icon: '👥',
            color: 'stat-blue',
            description: 'Registered patients'
        },
        {
            title: 'Total Doctors',
            value: dashboard.totalDoctors ?? 0,
            icon: '👨‍⚕️',
            color: 'stat-green',
            description: 'Medical professionals'
        },
        {
            title: 'Total Nurses',
            value: dashboard.totalNurses ?? 0,
            icon: '🩺',
            color: 'stat-cyan',
            description: 'Nursing staff'
        },
        {
            title: 'Total Appointments',
            value: dashboard.totalAppointments ?? 0,
            icon: '📅',
            color: 'stat-orange',
            description: 'All appointments'
        },
        {
            title: 'Completed Appointments',
            value: dashboard.completedAppointments ?? 0,
            icon: '✅',
            color: 'stat-green',
            description: 'Successfully completed'
        },
        {
            title: 'Pending Appointments',
            value: dashboard.pendingAppointments ?? 0,
            icon: '⏳',
            color: 'stat-orange',
            description: 'Awaiting completion'
        },
        {
            title: 'Cancelled Appointments',
            value: dashboard.cancelledAppointments ?? 0,
            icon: '❌',
            color: 'stat-red',
            description: 'Cancelled bookings'
        },
        {
            title: 'Total Revenue',
            value: formatCurrency(dashboard.totalRevenue),
            icon: '💰',
            color: 'stat-purple',
            description: 'Hospital revenue'
        }
    ];

    const appointmentChartData = [
        {
            name: 'Total',
            appointments: Number(appointmentReport.totalAppointments ?? dashboard.totalAppointments ?? 0)
        },
        {
            name: 'Scheduled',
            appointments: Number(appointmentReport.scheduledAppointments ?? dashboard.pendingAppointments ?? 0)
        },
        {
            name: 'Completed',
            appointments: Number(appointmentReport.completedAppointments ?? dashboard.completedAppointments ?? 0)
        },
        {
            name: 'Cancelled',
            appointments: Number(appointmentReport.cancelledAppointments ?? dashboard.cancelledAppointments ?? 0)
        }
    ];

    const billingChartData = [
        {
            name: 'Total',
            amount: Number(billingReport.totalAmount || 0)
        },
        {
            name: 'Paid',
            amount: Number(billingReport.paidAmount || 0)
        },
        {
            name: 'Pending',
            amount: Number(billingReport.pendingAmount || 0)
        }
    ];

    if (loading) {
        return (
            <div className="analytics-loading">
                <div className="analytics-loader-icon">🏥</div>
                <h4>Preparing Your Dashboard</h4>
                <p>Loading hospital analytics...</p>
                <div className="analytics-loader-line"></div>
            </div>
        );
    }

    return (
        <div className="analytics-page">

            <div className="analytics-orb analytics-orb-one"></div>
            <div className="analytics-orb analytics-orb-two"></div>
            <div className="analytics-orb analytics-orb-three"></div>

            {/* HEADER */}
            <div className="analytics-header analytics-reveal">
                <div className="analytics-header-content">
                    <div>
                        <span className="analytics-eyebrow">
                            🏥 MEDCORE HEALTHCARE MANAGEMENT
                        </span>

                        <h1>
                            Analytics <span>Dashboard</span> 📊
                        </h1>

                        <p>
                            Welcome back, <strong>{staffName}</strong>! 👋
                            <br />
                            Your complete hospital performance overview.
                        </p>

                        <div className="analytics-header-tags">
                            <span>💙 Patient Care</span>
                            <span>🩺 Medical Services</span>
                            <span>📈 Smart Insights</span>
                        </div>
                    </div>

                    <div className="analytics-header-right">
                        <div className="analytics-header-icon">📊</div>

                        <button
                            className="analytics-refresh"
                            onClick={loadAnalytics}
                        >
                            <span>↻</span> Refresh Dashboard
                        </button>
                    </div>
                </div>
            </div>

            {error && (
                <div className="analytics-error">
                    ⚠️ {error}
                </div>
            )}

            {/* HOSPITAL STATISTICS */}
            <div className="analytics-section-heading analytics-reveal">
                <div>
                    <span>📌 OVERVIEW</span>
                    <h2>Hospital Statistics</h2>
                    <p>Important hospital performance indicators.</p>
                </div>
                <span className="analytics-heading-icon">🏥</span>
            </div>

            <div className="row g-4 analytics-stats-grid">
                {stats.map((item, index) => (
                    <div
                        className="col-xl-3 col-md-4 col-sm-6"
                        key={item.title}
                    >
                        <div
                            className={`analytics-stat-card ${item.color}`}
                            style={{
                                animationDelay: `${index * 0.09}s`
                            }}
                        >
                            <div className="stat-card-top">
                                <div className="stat-icon">
                                    {item.icon}
                                </div>
                                <span className="stat-card-decoration">
                                    ✦
                                </span>
                            </div>

                            <p className="stat-label">{item.title}</p>

                            <h3 className="stat-value">
                                {typeof item.value === 'number' ? (
                                    <AnimatedStat value={item.value} />
                                ) : item.value}
                            </h3>

                            <div className="stat-card-footer">
                                <span>✧</span> {item.description}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* APPOINTMENT REPORT */}
            <div className="analytics-section-heading analytics-reveal">
                <div>
                    <span>📅 APPOINTMENT MANAGEMENT</span>
                    <h2>Appointment Report</h2>
                    <p>Track your hospital appointment activities.</p>
                </div>
                <span className="analytics-heading-icon">🗓️</span>
            </div>

            <div className="row g-4 mb-4">
                {[
                    {
                        title: 'Total Appointments',
                        value: appointmentReport.totalAppointments ?? dashboard.totalAppointments ?? 0,
                        icon: '📋',
                        color: 'stat-blue'
                    },
                    {
                        title: 'Scheduled',
                        value: appointmentReport.scheduledAppointments ?? dashboard.pendingAppointments ?? 0,
                        icon: '⏰',
                        color: 'stat-orange'
                    },
                    {
                        title: 'Completed',
                        value: appointmentReport.completedAppointments ?? dashboard.completedAppointments ?? 0,
                        icon: '🎯',
                        color: 'stat-green'
                    },
                    {
                        title: 'Cancelled',
                        value: appointmentReport.cancelledAppointments ?? dashboard.cancelledAppointments ?? 0,
                        icon: '🚫',
                        color: 'stat-red'
                    }
                ].map((item, index) => (
                    <div className="col-xl-3 col-sm-6" key={item.title}>
                        <div
                            className={`analytics-report-card ${item.color}`}
                            style={{
                                animationDelay: `${index * 0.12}s`
                            }}
                        >
                            <div className="report-card-icon">{item.icon}</div>
                            <p>{item.title}</p>
                            <h3><AnimatedStat value={item.value} /></h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* APPOINTMENT CHART */}
            <div className="analytics-chart-card analytics-reveal">
                <div className="analytics-chart-heading">
                    <div>
                        <span>📊 PERFORMANCE</span>
                        <h3>Appointment Statistics</h3>
                        <p>Appointment status comparison.</p>
                    </div>
                    <div className="chart-heading-icon">📈</div>
                </div>

                <div className="analytics-chart-area">
                    <ResponsiveContainer width="100%" height={320}>
                        <BarChart
                            data={appointmentChartData}
                            margin={{ top: 15, right: 15, left: 0, bottom: 5 }}
                        >
                            <CartesianGrid
                                strokeDasharray="4 4"
                                stroke="#294666"
                            />
                            <XAxis
                                dataKey="name"
                                stroke="#b8d2ed"
                            />
                            <YAxis
                                allowDecimals={false}
                                stroke="#b8d2ed"
                            />
                            <Tooltip
                                contentStyle={{
                                    background: '#102b4b',
                                    border: '1px solid #1686ff',
                                    borderRadius: '12px',
                                    color: '#ffffff'
                                }}
                            />
                            <Bar
                                dataKey="appointments"
                                fill="#1686ff"
                                radius={[9, 9, 0, 0]}
                                animationDuration={1500}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* BILLING REPORT */}
            <div className="analytics-section-heading analytics-reveal">
                <div>
                    <span>💰 FINANCIAL MANAGEMENT</span>
                    <h2>Billing Report</h2>
                    <p>Monitor hospital billing and payments.</p>
                </div>
                <span className="analytics-heading-icon">💳</span>
            </div>

            <div className="row g-4 mb-4">
                {[
                    {
                        title: 'Total Bills',
                        value: billingReport.totalBills ?? 0,
                        icon: '🧾',
                        color: 'stat-blue'
                    },
                    {
                        title: 'Paid Bills',
                        value: billingReport.paidBills ?? 0,
                        icon: '✅',
                        color: 'stat-green'
                    },
                    {
                        title: 'Pending Bills',
                        value: billingReport.pendingBills ?? 0,
                        icon: '⌛',
                        color: 'stat-orange'
                    }
                ].map((item, index) => (
                    <div className="col-md-4" key={item.title}>
                        <div
                            className={`analytics-report-card ${item.color}`}
                            style={{
                                animationDelay: `${index * 0.12}s`
                            }}
                        >
                            <div className="report-card-icon">{item.icon}</div>
                            <p>{item.title}</p>
                            <h3><AnimatedStat value={item.value} /></h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* REVENUE */}
            <div className="analytics-chart-card analytics-reveal">
                <div className="analytics-chart-heading">
                    <div>
                        <span>💎 FINANCIAL OVERVIEW</span>
                        <h3>Revenue Overview</h3>
                        <p>Hospital payment and revenue statistics.</p>
                    </div>
                    <div className="chart-heading-icon">💵</div>
                </div>

                <div className="row revenue-summary">
                    <div className="col-md-4">
                        <div className="revenue-item">
                            <span>💰 Total Amount</span>
                            <h4>{formatCurrency(billingReport.totalAmount)}</h4>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="revenue-item">
                            <span>✅ Paid Amount</span>
                            <h4 className="revenue-paid">
                                {formatCurrency(billingReport.paidAmount)}
                            </h4>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="revenue-item">
                            <span>⏳ Pending Amount</span>
                            <h4 className="revenue-pending">
                                {formatCurrency(billingReport.pendingAmount)}
                            </h4>
                        </div>
                    </div>
                </div>

                <div className="analytics-chart-area">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={billingChartData}>
                            <CartesianGrid
                                strokeDasharray="4 4"
                                stroke="#294666"
                            />
                            <XAxis dataKey="name" stroke="#b8d2ed" />
                            <YAxis stroke="#b8d2ed" />
                            <Tooltip
                                formatter={(value) => formatCurrency(value)}
                                contentStyle={{
                                    background: '#102b4b',
                                    border: '1px solid #00b9d4',
                                    borderRadius: '12px',
                                    color: '#ffffff'
                                }}
                            />
                            <Bar
                                dataKey="amount"
                                fill="#00b9d4"
                                radius={[9, 9, 0, 0]}
                                animationDuration={1500}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="analytics-footer">
                💙 <strong>MEDCORE HMS</strong> — Technology with care.
                <span> 🏥 Every patient matters.</span>
            </div>
        </div>
    );
}

export default AnalyticsDashboard;
