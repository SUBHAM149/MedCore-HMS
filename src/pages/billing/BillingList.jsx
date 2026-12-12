
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import {
    FaFileInvoiceDollar,
    FaMoneyBillWave,
    FaWallet,
    FaSearch,
    FaSyncAlt,
    FaPlus,
    FaFilter,
    FaEye,
    FaCalendarAlt,
    FaFileInvoice
} from 'react-icons/fa';

import billingService from '../../services/billingService';
import patientService from '../../services/patientService';

import '../../styles/billing.css';
import { useBillingAnimation } from '../../animations/billingAnimation';

function BillingList() {

    const [billings, setBillings] = useState([]);
    const [patients, setPatients] = useState([]);

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const { visible, getItemStyle } = useBillingAnimation(loading);

    const loadBillings = async () => {

        try {
            setLoading(true);
            setError('');

            const [billingResponse, patientResponse] = await Promise.all([
                billingService.getAllBillings(),
                patientService.getAllPatients()
            ]);

            const billingData =
                billingResponse?.data?.data ??
                billingResponse?.data ??
                billingResponse;

            const patientData =
                patientResponse?.data?.data ??
                patientResponse?.data ??
                patientResponse;

            setBillings(
                Array.isArray(billingData)
                    ? billingData
                    : billingData?.content || []
            );

            setPatients(
                Array.isArray(patientData)
                    ? patientData
                    : patientData?.content || patientData?.patients || []
            );

        } catch (err) {

            console.error('Error loading bills:', err);

            setError(
                err.response?.data?.message ||
                'Unable to load billing records.'
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBillings();
    }, []);

    // GET PATIENT NAME USING PATIENT ID
    const getPatientDetails = (bill) => {

        const patient = patients.find(
            p => Number(p.id) === Number(bill.patientId)
        );

        if (!patient) {
            return {
                name: bill.patientName || `Patient #${bill.patientId || 'Unknown'}`,
                code: bill.patientCode || 'N/A'
            };
        }

        return {
            name: `${patient.firstName || ''} ${patient.lastName || ''}`.trim()
                || `Patient #${patient.id}`,

            code: patient.patientCode || 'N/A'
        };
    };

    const filteredBillings = useMemo(() => {

        return billings.filter((bill) => {

            const patient = patients.find(
                p => Number(p.id) === Number(bill.patientId)
            );

            const patientName = patient
                ? `${patient.firstName || ''} ${patient.lastName || ''}`.trim()
                : bill.patientName || '';

            const patientCode = patient?.patientCode || bill.patientCode || '';

            const searchText = [
                bill.id,
                bill.invoiceNumber,
                patientName,
                patientCode,
                bill.status
            ].filter(Boolean).join(' ').toLowerCase();

            const matchesSearch = searchText.includes(search.toLowerCase().trim());

            const matchesStatus = !statusFilter || bill.status === statusFilter;

            const matchesDate = !dateFilter || bill.issueDate === dateFilter;

            return matchesSearch && matchesStatus && matchesDate;
        });

    }, [billings, patients, search, statusFilter, dateFilter]);

    const totalAmount = billings.reduce(
        (sum, bill) => sum + Number(bill.totalAmount || 0), 0
    );

    const paidAmount = billings.reduce(
        (sum, bill) => sum + Number(bill.paidAmount || 0), 0
    );

    const pendingAmount = billings.reduce(
        (sum, bill) => sum + Number(bill.balanceAmount || 0), 0
    );

    const formatCurrency = (amount) =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(Number(amount || 0));

    const getStatusClass = (status) => {

        switch (status) {
            case 'PAID':
                return 'billing-status-paid';

            case 'PARTIALLY_PAID':
                return 'billing-status-partial';

            case 'OVERDUE':
                return 'billing-status-overdue';

            case 'CANCELLED':
                return 'billing-status-cancelled';

            default:
                return 'billing-status-pending';
        }
    };

    const resetFilters = () => {
        setSearch('');
        setStatusFilter('');
        setDateFilter('');
    };

    if (loading) {
        return (
            <div className="billing-list-loading">
                <div className="billing-list-spinner"></div>
                <h5>Loading Billing Records...</h5>
                <p>Please wait while we retrieve your invoices.</p>
            </div>
        );
    }

    return (

        <div className={`billing-page ${visible ? 'billing-list-visible' : ''}`}>

            {/* HEADER */}
            <div className="billing-list-header billing-list-reveal">

                <div>
                    <span className="billing-list-overline">
                        <FaFileInvoiceDollar /> FINANCIAL MANAGEMENT
                    </span>

                    <h2>Billing Management</h2>
                    <p>Manage invoices, payments and outstanding balances.</p>
                </div>

                <div className="billing-list-header-actions">

                    <button
                        type="button"
                        className="billing-list-refresh"
                        onClick={loadBillings}
                        disabled={loading}
                    >
                        <FaSyncAlt /> Refresh
                    </button>

                    <Link to="/billing/create" className="billing-list-create">
                        <FaPlus /> Create Bill
                    </Link>

                </div>
            </div>

            {error && (
                <div className="billing-list-error">
                    {error}

                    <button type="button" onClick={loadBillings}>
                        Try Again
                    </button>
                </div>
            )}

            {/* STATISTICS */}
            <div className="billing-list-stats">

                <div className="billing-stat-card billing-list-reveal"
                    style={getItemStyle(0)}>

                    <div className="billing-stat-icon stat-blue">
                        <FaFileInvoiceDollar />
                    </div>

                    <div>
                        <span>Total Billing</span>
                        <h3>{formatCurrency(totalAmount)}</h3>
                        <small>{billings.length} invoices</small>
                    </div>

                </div>

                <div className="billing-stat-card billing-list-reveal"
                    style={getItemStyle(1)}>

                    <div className="billing-stat-icon stat-green">
                        <FaMoneyBillWave />
                    </div>

                    <div>
                        <span>Paid Amount</span>

                        <h3 className="billing-paid-text">
                            {formatCurrency(paidAmount)}
                        </h3>

                        <small>Payments received</small>
                    </div>

                </div>

                <div className="billing-stat-card billing-list-reveal"
                    style={getItemStyle(2)}>

                    <div className="billing-stat-icon stat-orange">
                        <FaWallet />
                    </div>

                    <div>
                        <span>Outstanding Balance</span>

                        <h3 className="billing-balance-text">
                            {formatCurrency(pendingAmount)}
                        </h3>

                        <small>Pending collection</small>
                    </div>

                </div>

            </div>

            {/* FILTERS */}
            <div className="billing-filter-card billing-list-reveal">

                <div className="billing-filter-heading">

                    <div className="billing-filter-icon">
                        <FaFilter />
                    </div>

                    <div>
                        <h5>Search and Filter Bills</h5>
                        <p>Find invoices using patient, status or date.</p>
                    </div>

                </div>

                <div className="billing-filter-grid">

                    <div className="billing-filter-field">
                        <label>Search Bills</label>

                        <div className="billing-search-box">
                            <FaSearch />

                            <input
                                type="search"
                                placeholder="Invoice, patient, code..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="billing-filter-field">
                        <label>Billing Status</label>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">All Statuses</option>
                            <option value="PENDING">PENDING</option>
                            <option value="PARTIALLY_PAID">PARTIALLY PAID</option>
                            <option value="PAID">PAID</option>
                            <option value="OVERDUE">OVERDUE</option>
                            <option value="CANCELLED">CANCELLED</option>
                        </select>
                    </div>

                    <div className="billing-filter-field">
                        <label>Issue Date</label>

                        <div className="billing-date-box">
                            <FaCalendarAlt />

                            <input
                                type="date"
                                value={dateFilter}
                                onChange={(e) => setDateFilter(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        className="billing-reset-btn"
                        onClick={resetFilters}
                    >
                        Reset Filters
                    </button>

                </div>
            </div>

            {/* BILLING RECORDS */}
            <div className="billing-records-card billing-list-reveal">

                <div className="billing-records-header">

                    <div>
                        <h5>
                            <FaFileInvoice /> Billing Records
                        </h5>

                        <p>View and manage all hospital invoices.</p>
                    </div>

                    <span className="billing-record-count">
                        {filteredBillings.length} Records
                    </span>

                </div>

                <div className="table-responsive">

                    <table className="table billing-list-table align-middle">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Invoice</th>
                                <th>Patient</th>
                                <th>Issue Date</th>
                                <th>Total</th>
                                <th>Paid</th>
                                <th>Balance</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredBillings.length > 0 ? (

                                filteredBillings.map((bill, index) => {

                                    const patient = getPatientDetails(bill);

                                    return (
                                        <tr key={bill.id} style={getItemStyle(index)}>

                                            <td>#{bill.id}</td>

                                            <td className="billing-invoice-code">
                                                {bill.invoiceNumber || 'N/A'}
                                            </td>

                                            <td>
                                                <div className="billing-patient-name">
                                                    {patient.name}
                                                </div>

                                                <small className="billing-patient-code">
                                                    {patient.code}
                                                </small>
                                            </td>

                                            <td>{bill.issueDate || 'N/A'}</td>

                                            <td>{formatCurrency(bill.totalAmount)}</td>

                                            <td className="billing-paid-text">
                                                {formatCurrency(bill.paidAmount)}
                                            </td>

                                            <td className="billing-balance-text">
                                                {formatCurrency(bill.balanceAmount)}
                                            </td>

                                            <td>
                                                <span className={`billing-list-status ${getStatusClass(bill.status)}`}>
                                                    {bill.status || 'UNKNOWN'}
                                                </span>
                                            </td>

                                            <td>
                                                <Link
                                                    to={`/billing/${bill.id}`}
                                                    className="billing-view-btn"
                                                >
                                                    <FaEye /> View
                                                </Link>
                                            </td>

                                        </tr>
                                    );
                                })

                            ) : (

                                <tr>
                                    <td colSpan="9" className="billing-empty">
                                        <FaFileInvoiceDollar />
                                        <strong>No billing records found.</strong>
                                        <span>Try changing your search or filters.</span>
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

                <div className="billing-records-footer">
                    Showing {filteredBillings.length} of {billings.length} billing records
                </div>

            </div>

        </div>
    );
}

export default BillingList;
