
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import {
    FaArrowLeft,
    FaFileInvoiceDollar,
    FaUser,
    FaCalendarAlt,
    FaMoneyBillWave,
    FaSave,
    FaTimes
} from 'react-icons/fa';

import billingService from '../../services/billingService';
import patientService from '../../services/patientService';
import { useBillingEditAnimation } from '../../animations/billingEditAnimation';

import '../../styles/billingEdit.css';

function BillingEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        invoiceNumber: '',
        patientId: '',
        appointmentId: '',
        issueDate: '',
        dueDate: '',
        consultationFee: '',
        additionalCharges: '0',
        discountAmount: '0',
        taxAmount: '0',
        description: ''
    });

    const { visible, getItemStyle } = useBillingEditAnimation(loading);

    useEffect(() => {
        loadBilling();
    }, [id]);

    const loadBilling = async () => {
        try {
            setLoading(true);
            setError('');

            const [billingResponse, patientResponse] = await Promise.all([
                billingService.getBillingById(id),
                patientService.getAllPatients()
            ]);

            const billing = billingResponse?.data?.data
                ?? billingResponse?.data
                ?? billingResponse;

            const patientData = patientResponse?.data?.data
                ?? patientResponse?.data
                ?? patientResponse;

            const patientList = Array.isArray(patientData)
                ? patientData
                : patientData?.content || patientData?.patients || [];

            setPatients(patientList);

            setFormData({
                invoiceNumber: billing.invoiceNumber || '',
                patientId: billing.patientId ?? '',
                appointmentId: billing.appointmentId ?? '',
                issueDate: billing.issueDate || '',
                dueDate: billing.dueDate || '',
                consultationFee: billing.consultationFee ?? '',
                additionalCharges: billing.additionalCharges ?? 0,
                discountAmount: billing.discountAmount ?? 0,
                taxAmount: billing.taxAmount ?? 0,
                description: billing.description || ''
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load billing information.'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));

        setError('');
    };

    const totalAmount = useMemo(() => {
        return (
            Number(formData.consultationFee || 0) +
            Number(formData.additionalCharges || 0) -
            Number(formData.discountAmount || 0) +
            Number(formData.taxAmount || 0)
        );
    }, [formData]);

    const formatCurrency = (amount) =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(Number(amount || 0));

    const getPatientName = (patient) => {
        return `${patient.firstName || ''} ${patient.lastName || ''}`.trim()
            || `Patient #${patient.id}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.patientId) {
            setError('Please select a patient.');
            return;
        }

        if (!formData.invoiceNumber.trim()) {
            setError('Please enter invoice number.');
            return;
        }

        if (totalAmount < 0) {
            setError('Total amount cannot be negative.');
            return;
        }

        if (formData.dueDate && formData.dueDate < formData.issueDate) {
            setError('Due date cannot be before issue date.');
            return;
        }

        try {
            setSaving(true);
            setError('');

            const billingData = {
                invoiceNumber: formData.invoiceNumber.trim(),
                patientId: Number(formData.patientId),
                appointmentId: formData.appointmentId
                    ? Number(formData.appointmentId)
                    : null,
                issueDate: formData.issueDate,
                dueDate: formData.dueDate || null,
                consultationFee: Number(formData.consultationFee || 0),
                additionalCharges: Number(formData.additionalCharges || 0),
                discountAmount: Number(formData.discountAmount || 0),
                taxAmount: Number(formData.taxAmount || 0),
                description: formData.description.trim()
            };

            await billingService.updateBilling(id, billingData);

            navigate(`/billing/${id}`);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to update billing information.'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="billing-edit-loading">
                <div className="billing-edit-spinner"></div>
                <h5>Loading Billing Information...</h5>
            </div>
        );
    }

    return (
        <div className={`billing-edit-page ${visible ? 'billing-edit-visible' : ''}`}>

            {/* HEADER */}
            <div
                className="billing-edit-header"
                style={getItemStyle(0)}
            >
                <div>
                    <span className="billing-edit-overline">
                        <FaFileInvoiceDollar /> FINANCIAL MANAGEMENT
                    </span>

                    <h2>Edit Billing</h2>
                    <p>Update patient invoice and payment information.</p>
                </div>

                <Link to={`/billing/${id}`} className="billing-edit-back">
                    <FaArrowLeft /> Back to Details
                </Link>
            </div>

            {error && (
                <div className="billing-edit-alert">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>

                {/* PATIENT INFORMATION */}
                <div
                    className="billing-edit-card"
                    style={getItemStyle(1)}
                >
                    <div className="billing-edit-card-heading">
                        <FaUser />

                        <div>
                            <h5>Patient Information</h5>
                            <p>Select the patient associated with this invoice.</p>
                        </div>
                    </div>

                    <div className="billing-edit-grid">

                        <div className="billing-edit-field">
                            <label>Patient Name *</label>

                            <select
                                name="patientId"
                                value={formData.patientId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Patient</option>

                                {patients.map(patient => (
                                    <option
                                        key={patient.id}
                                        value={patient.id}
                                    >
                                        {getPatientName(patient)} - {patient.patientCode || `ID ${patient.id}`}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="billing-edit-field">
                            <label>Appointment ID</label>

                            <input
                                type="number"
                                name="appointmentId"
                                value={formData.appointmentId}
                                onChange={handleChange}
                                min="1"
                                placeholder="Optional appointment ID"
                            />
                        </div>

                    </div>
                </div>

                {/* INVOICE INFORMATION */}
                <div
                    className="billing-edit-card"
                    style={getItemStyle(2)}
                >
                    <div className="billing-edit-card-heading">
                        <FaCalendarAlt />

                        <div>
                            <h5>Invoice Information</h5>
                            <p>Update invoice number and dates.</p>
                        </div>
                    </div>

                    <div className="billing-edit-grid">

                        <div className="billing-edit-field">
                            <label>Invoice Number *</label>

                            <input
                                type="text"
                                name="invoiceNumber"
                                value={formData.invoiceNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="billing-edit-field">
                            <label>Issue Date *</label>

                            <input
                                type="date"
                                name="issueDate"
                                value={formData.issueDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="billing-edit-field">
                            <label>Due Date</label>

                            <input
                                type="date"
                                name="dueDate"
                                value={formData.dueDate}
                                min={formData.issueDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="billing-edit-field full-width">
                            <label>Description</label>

                            <textarea
                                name="description"
                                rows="3"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter billing description..."
                            />
                        </div>

                    </div>
                </div>

                {/* PAYMENT INFORMATION */}
                <div
                    className="billing-edit-card"
                    style={getItemStyle(3)}
                >
                    <div className="billing-edit-card-heading">
                        <FaMoneyBillWave />

                        <div>
                            <h5>Payment Information</h5>
                            <p>Update charges, discount and tax.</p>
                        </div>
                    </div>

                    <div className="billing-edit-grid">

                        <div className="billing-edit-field">
                            <label>Consultation Fee (₹) *</label>

                            <input
                                type="number"
                                name="consultationFee"
                                value={formData.consultationFee}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                        <div className="billing-edit-field">
                            <label>Additional Charges (₹)</label>

                            <input
                                type="number"
                                name="additionalCharges"
                                value={formData.additionalCharges}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                            />
                        </div>

                        <div className="billing-edit-field">
                            <label>Discount Amount (₹)</label>

                            <input
                                type="number"
                                name="discountAmount"
                                value={formData.discountAmount}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                            />
                        </div>

                        <div className="billing-edit-field">
                            <label>Tax Amount (₹)</label>

                            <input
                                type="number"
                                name="taxAmount"
                                value={formData.taxAmount}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                            />
                        </div>

                    </div>

                    <div className="billing-edit-total">
                        <div>
                            <span>Calculated Total Amount</span>
                            <small>Consultation + Charges - Discount + Tax</small>
                        </div>

                        <h3>{formatCurrency(totalAmount)}</h3>
                    </div>
                </div>

                {/* ACTIONS */}
                <div
                    className="billing-edit-actions"
                    style={getItemStyle(4)}
                >
                    <Link
                        to={`/billing/${id}`}
                        className="billing-edit-cancel"
                    >
                        <FaTimes /> Cancel
                    </Link>

                    <button
                        type="submit"
                        className="billing-edit-submit"
                        disabled={saving}
                    >
                        <FaSave />
                        {saving ? 'Updating...' : 'Update Billing'}
                    </button>
                </div>

            </form>
        </div>
    );
}

export default BillingEdit;
