
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
    FaArrowLeft,
    FaFileInvoiceDollar,
    FaUser,
    FaCalendarAlt,
    FaCreditCard,
    FaMoneyBillWave,
    FaSave,
    FaSyncAlt,
    FaCheckCircle,
    FaWallet
} from 'react-icons/fa';

import billingService from '../../services/billingService';
import '../../styles/billingDetails.css';
import { useBillingDetailsAnimation } from '../../animations/billingDetailsAnimation';

function BillingDetails() {
    const { id } = useParams();

    const [billing, setBilling] = useState(null);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const { visible, getItemStyle } =
        useBillingDetailsAnimation(loading);

    const loadBilling = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await billingService.getBillingById(id);
            const data = response?.data?.data ?? response?.data ?? response;

            setBilling(data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load billing details.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBilling();
    }, [id]);

    const formatCurrency = (amount) =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(Number(amount || 0));

    const handlePayment = async (e) => {
        e.preventDefault();

        const amount = Number(paymentAmount);

        if (!amount || amount <= 0) {
            setError('Please enter a valid payment amount.');
            return;
        }

        if (amount > Number(billing.balanceAmount)) {
            setError('Payment cannot exceed the outstanding balance.');
            return;
        }

        try {
            setSaving(true);
            setError('');
            setMessage('');

            await billingService.recordPayment(id, amount);

            setPaymentAmount('');
            setMessage('Payment recorded successfully!');

            await loadBilling();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to record payment.'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="billing-details-loading">
                <div className="billing-details-spinner"></div>
                <h5>Loading Billing Details...</h5>
                <p>Please wait while we retrieve the invoice.</p>
            </div>
        );
    }

    if (!billing) {
        return (
            <div className="billing-details-page">
                <div className="billing-details-error">
                    {error || 'Billing record not found.'}
                </div>
                <Link to="/billing" className="billing-back-btn">
                    <FaArrowLeft /> Back to Billing
                </Link>
            </div>
        );
    }

    const status = (billing.status || 'UNKNOWN').toLowerCase();

    return (
        <div className={`billing-details-page ${visible ? 'billing-visible' : ''}`}>

            <div className="billing-details-header billing-reveal">
                <div>
                    <span className="billing-overline">
                        <FaFileInvoiceDollar /> FINANCIAL MANAGEMENT
                    </span>
                    <h2>Billing Details</h2>
                    <p>Invoice: {billing.invoiceNumber || 'N/A'}</p>
                </div>

                <div className="billing-header-actions">
                    <Link to={`/billing/${id}/edit`} className="billing-edit-btn">
                        <FaFileInvoiceDollar /> Edit Billing
                    </Link>

                    <Link to="/billing" className="billing-back-btn">
                        <FaArrowLeft /> Back
                    </Link>
                </div>
            </div>

            {error && (
                <div className="billing-alert billing-alert-error">
                    {error}
                </div>
            )}

            {message && (
                <div className="billing-alert billing-alert-success">
                    <FaCheckCircle /> {message}
                </div>
            )}

            <div className="billing-invoice-hero billing-reveal">
                <div className="billing-invoice-icon">
                    <FaFileInvoiceDollar />
                </div>

                <div className="billing-invoice-info">
                    <span>INVOICE NUMBER</span>
                    <h3>{billing.invoiceNumber || 'N/A'}</h3>
                    <p>Billing ID: #{billing.id}</p>
                </div>

                <div className={`billing-status status-${status}`}>
                    {billing.status || 'UNKNOWN'}
                </div>
            </div>

            <div className="billing-section billing-reveal">
                <div className="billing-section-heading">
                    <div className="billing-section-icon">
                        <FaUser />
                    </div>
                    <div>
                        <h4>Invoice Information</h4>
                        <p>Patient and invoice details</p>
                    </div>
                </div>

                <div className="billing-info-grid">
                    {[
                        ['Patient Name', billing.patientName || 'N/A'],
                        ['Patient Code', billing.patientCode || 'N/A'],
                        ['Patient ID', billing.patientId ?? 'N/A'],
                        ['Appointment ID', billing.appointmentId ?? 'N/A'],
                        ['Issue Date', billing.issueDate || 'N/A'],
                        ['Due Date', billing.dueDate || 'N/A'],
                        ['Description', billing.description || 'N/A']
                    ].map(([label, value], index) => (
                        <div className="billing-info-item" key={label}
                            style={getItemStyle(index)}>
                            <span>{label}</span>
                            <strong>{value}</strong>
                        </div>
                    ))}
                </div>
            </div>

            <div className="billing-section billing-reveal">
                <div className="billing-section-heading">
                    <div className="billing-section-icon">
                        <FaWallet />
                    </div>
                    <div>
                        <h4>Payment Summary</h4>
                        <p>Complete financial breakdown</p>
                    </div>
                </div>

                <div className="billing-summary-grid">
                    <div className="billing-summary-card">
                        <span>Consultation Fee</span>
                        <h4>{formatCurrency(billing.consultationFee)}</h4>
                    </div>

                    <div className="billing-summary-card">
                        <span>Additional Charges</span>
                        <h4>{formatCurrency(billing.additionalCharges)}</h4>
                    </div>

                    <div className="billing-summary-card">
                        <span>Discount</span>
                        <h4>{formatCurrency(billing.discountAmount)}</h4>
                    </div>

                    <div className="billing-summary-card">
                        <span>Tax</span>
                        <h4>{formatCurrency(billing.taxAmount)}</h4>
                    </div>

                    <div className="billing-summary-card total">
                        <span>Total Amount</span>
                        <h4>{formatCurrency(billing.totalAmount)}</h4>
                    </div>

                    <div className="billing-summary-card paid">
                        <span>Paid Amount</span>
                        <h4>{formatCurrency(billing.paidAmount)}</h4>
                    </div>

                    <div className="billing-summary-card balance">
                        <span>Outstanding Balance</span>
                        <h4>{formatCurrency(billing.balanceAmount)}</h4>
                    </div>
                </div>
            </div>

            {Number(billing.balanceAmount) > 0 &&
                billing.status !== 'CANCELLED' && (
                    <div className="billing-section billing-payment-section billing-reveal">
                        <div className="billing-section-heading">
                            <div className="billing-section-icon">
                                <FaCreditCard />
                            </div>
                            <div>
                                <h4>Record Payment</h4>
                                <p>Enter the amount received from the patient</p>
                            </div>
                        </div>

                        <div className="billing-payment-balance">
                            <span>Remaining Balance</span>
                            <strong>{formatCurrency(billing.balanceAmount)}</strong>
                        </div>

                        <form onSubmit={handlePayment}>
                            <label htmlFor="paymentAmount">
                                Payment Amount (₹)
                            </label>

                            <div className="billing-payment-input">
                                <FaMoneyBillWave />
                                <input
                                    id="paymentAmount"
                                    type="number"
                                    placeholder="Enter payment amount"
                                    value={paymentAmount}
                                    onChange={(e) => setPaymentAmount(e.target.value)}
                                    min="0.01"
                                    max={billing.balanceAmount}
                                    step="0.01"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="billing-submit-btn"
                                disabled={saving}
                            >
                                {saving ? (
                                    <>
                                        <FaSyncAlt className="billing-spin" />
                                        Recording...
                                    </>
                                ) : (
                                    <>
                                        <FaSave /> Record Payment
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                )}

            {Number(billing.balanceAmount) <= 0 && (
                <div className="billing-paid-banner">
                    <FaCheckCircle />
                    <div>
                        <strong>Payment Completed</strong>
                        <p>This invoice has no outstanding balance.</p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default BillingDetails;
