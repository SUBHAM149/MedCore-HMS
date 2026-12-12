
import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';

import reportService from '../../services/reportService';
import './ReportDashboard.css';

function ReportDashboard() {
  const [appointmentReport, setAppointmentReport] = useState(null);
  const [billingReport, setBillingReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadReports = async () => {
    try {
      setLoading(true);
      setError('');

      const results = await Promise.allSettled([
        reportService.getAppointmentReport(),
        reportService.getBillingReport()
      ]);

      if (results[0].status === 'fulfilled') {
        const response = results[0].value;
        setAppointmentReport(response?.data || response);
      } else {
        setAppointmentReport(null);
      }

      if (results[1].status === 'fulfilled') {
        const response = results[1].value;
        setBillingReport(response?.data || response);
      } else {
        setBillingReport(null);
      }

      if (results.every(result => result.status === 'rejected')) {
        setError('Unable to load reports. Please check your backend.');
      } else if (results.some(result => result.status === 'rejected')) {
        setError('Some reports could not be loaded.');
      }
    } catch (err) {
      console.error('Report loading error:', err);
      setError('Failed to load reports.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN', {
      maximumFractionDigits: 2
    })}`;

  const appointmentChartData = appointmentReport
    ? [
        { name: 'Scheduled', value: Number(appointmentReport.scheduledAppointments || 0) },
        { name: 'Completed', value: Number(appointmentReport.completedAppointments || 0) },
        { name: 'Cancelled', value: Number(appointmentReport.cancelledAppointments || 0) }
      ]
    : [];

  const billingChartData = billingReport
    ? [
        { name: 'Paid', amount: Number(billingReport.paidAmount || 0) },
        { name: 'Pending', amount: Number(billingReport.pendingAmount || 0) }
      ]
    : [];

  if (loading) {
    return (
      <div className="report-loading">
        <div className="report-spinner"></div>
        <p>Loading hospital reports...</p>
      </div>
    );
  }

  return (
    <div className="report-dashboard">

      <div className="report-header">
        <div>
          <span className="report-eyebrow">MEDCORE HMS • ANALYTICS</span>
          <h1>📊 Reports Dashboard</h1>
          <p>Hospital appointments and billing performance overview.</p>
        </div>

        <button className="report-refresh-btn" onClick={loadReports}>
          ↻ Refresh Reports
        </button>
      </div>

      {error && <div className="report-error">⚠️ {error}</div>}

      {/* APPOINTMENT REPORT */}
      <section className="report-section">
        <div className="report-section-heading">
          <div>
            <span>📅 APPOINTMENT ANALYTICS</span>
            <h2>Appointment Report</h2>
          </div>
        </div>

        {appointmentReport ? (
          <>
            <div className="report-stats-grid">
              <div className="report-stat-card">
                <span>📋</span>
                <p>Total Appointments</p>
                <h3>{appointmentReport.totalAppointments ?? 0}</h3>
              </div>

              <div className="report-stat-card scheduled">
                <span>🕒</span>
                <p>Scheduled</p>
                <h3>{appointmentReport.scheduledAppointments ?? 0}</h3>
              </div>

              <div className="report-stat-card completed">
                <span>✅</span>
                <p>Completed</p>
                <h3>{appointmentReport.completedAppointments ?? 0}</h3>
              </div>

              <div className="report-stat-card cancelled">
                <span>❌</span>
                <p>Cancelled</p>
                <h3>{appointmentReport.cancelledAppointments ?? 0}</h3>
              </div>
            </div>

            <div className="report-chart-card">
              <h3>Appointment Status Overview</h3>
              <p>Distribution of appointments by status</p>

              <div className="report-chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={appointmentChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#294968" />
                    <XAxis dataKey="name" stroke="#B8D2ED" />
                    <YAxis allowDecimals={false} stroke="#B8D2ED" />
                    <Tooltip
                      contentStyle={{
                        background: '#102B4B',
                        border: '1px solid #1686FF',
                        borderRadius: '10px',
                        color: '#EAF3FF'
                      }}
                    />
                    <Legend />
                    <Bar
                      dataKey="value"
                      name="Appointments"
                      fill="#1686FF"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        ) : (
          <div className="report-empty">Appointment report is unavailable.</div>
        )}
      </section>

      {/* BILLING REPORT */}
      <section className="report-section">
        <div className="report-section-heading">
          <div>
            <span>💳 BILLING ANALYTICS</span>
            <h2>Billing Report</h2>
          </div>
        </div>

        {billingReport ? (
          <>
            <div className="report-stats-grid">
              <div className="report-stat-card">
                <span>🧾</span>
                <p>Total Bills</p>
                <h3>{billingReport.totalBills ?? 0}</h3>
              </div>

              <div className="report-stat-card completed">
                <span>💚</span>
                <p>Paid Bills</p>
                <h3>{billingReport.paidBills ?? 0}</h3>
              </div>

              <div className="report-stat-card cancelled">
                <span>⏳</span>
                <p>Pending Bills</p>
                <h3>{billingReport.pendingBills ?? 0}</h3>
              </div>

              <div className="report-stat-card">
                <span>💰</span>
                <p>Total Amount</p>
                <h3>{formatCurrency(billingReport.totalAmount)}</h3>
              </div>
            </div>

            <div className="report-billing-grid">
              <div className="report-chart-card">
                <h3>Payment Summary</h3>
                <p>Hospital billing collection overview</p>

                <div className="payment-summary">
                  <div>
                    <span>Paid Amount</span>
                    <strong className="paid-text">
                      {formatCurrency(billingReport.paidAmount)}
                    </strong>
                  </div>

                  <div>
                    <span>Pending Amount</span>
                    <strong className="pending-text">
                      {formatCurrency(billingReport.pendingAmount)}
                    </strong>
                  </div>

                  <div>
                    <span>Total Amount</span>
                    <strong>
                      {formatCurrency(billingReport.totalAmount)}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="report-chart-card">
                <h3>Paid vs Pending Amount</h3>
                <p>Payment collection distribution</p>

                <div className="report-pie-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={billingChartData}
                        dataKey="amount"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        label
                      >
                        {billingChartData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={index === 0 ? '#00C9A7' : '#FFB84D'}
                          />
                        ))}
                      </Pie>

                      <Tooltip formatter={value => formatCurrency(value)} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="report-empty">Billing report is unavailable.</div>
        )}
      </section>

      <div className="report-footer">
        <span>🏥 MedCore HMS</span>
        <span>Hospital Management & Reporting System</span>
      </div>

    </div>
  );
}

export default ReportDashboard;
