
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
import '../../styles/billingCreate.css';
import { useBillingCreateAnimation } from '../../animations/billingCreateAnimation';

function BillingCreate() {
    const navigate = useNavigate();
    const visible = useBillingCreateAnimation();

    const [patients, setPatients] = useState([]);
    const [loadingPatients, setLoadingPatients] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const [formData, setFormData] = useState({
        patientId: '',
        appointmentId: '',
        invoiceNumber: '',
        issueDate: new Date().toISOString().split('T')[0],
        dueDate: '',
        description: '',
        consultationFee: '',
        additionalCharges: '0',
        discountAmount: '0',
        taxAmount: '0',
        status: 'PENDING'
    });

    useEffect(() => {
        loadPatients();
    }, []);

    const loadPatients = async () => {
        try {
            setLoadingPatients(true);
            setError('');

            const response = await patientService.getAllPatients();

            const data =
                response?.data?.data ??
                response?.data ??
                response;

            const patientList = Array.isArray(data)
                ? data
                : data?.content || data?.patients || [];

            setPatients(patientList);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load patients.'
            );
        } finally {
            setLoadingPatients(false);
        }
    };

    const getPatientName = (patient) => {
        return `${patient.firstName || ''} ${patient.lastName || ''}`.trim()
            || `Patient #${patient.id}`;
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
        const consultation = Number(formData.consultationFee || 0);
        const additional = Number(formData.additionalCharges || 0);
        const discount = Number(formData.discountAmount || 0);
        const tax = Number(formData.taxAmount || 0);

        return consultation + additional - discount + tax;
    }, [formData]);

    const formatCurrency = (amount) =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(Number(amount || 0));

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
            setMessage('');

            const billingData = {
                patientId: Number(formData.patientId),
                appointmentId: formData.appointmentId
                    ? Number(formData.appointmentId)
                    : null,
                invoiceNumber: formData.invoiceNumber.trim(),
                issueDate: formData.issueDate,
                dueDate: formData.dueDate || null,
                description: formData.description.trim(),
                consultationFee: Number(formData.consultationFee || 0),
                additionalCharges: Number(formData.additionalCharges || 0),
                discountAmount: Number(formData.discountAmount || 0),
                taxAmount: Number(formData.taxAmount || 0),
                status: formData.status
            };

            await billingService.createBilling(billingData);

            setMessage('Bill created successfully!');

            setTimeout(() => {
                navigate('/billing');
            }, 1000);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to create bill. Please check the information.'
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className={`billing-create-page ${visible ? 'billing-create-visible' : ''}`}>

            <div className="billing-create-header billing-create-reveal">
                <div>
                    <span className="billing-create-overline">
                        <FaFileInvoiceDollar /> FINANCIAL MANAGEMENT
                    </span>
                    <h2>Create New Bill</h2>
                    <p>Create a patient invoice and manage payment details.</p>
                </div>

                <Link to="/billing" className="billing-create-back">
                    <FaArrowLeft /> Back to Billing
                </Link>
            </div>

            {error && (
                <div className="billing-create-alert error">
                    {error}
                </div>
            )}

            {message && (
                <div className="billing-create-alert success">
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit}>

                {/* PATIENT INFORMATION */}
                <div className="billing-create-card billing-create-reveal">

                    <div className="billing-create-card-heading">
                        <FaUser />
                        <div>
                            <h5>Patient Information</h5>
                            <p>Select the patient for this invoice.</p>
                        </div>
                    </div>

                    <div className="billing-create-grid">

                        <div className="billing-create-field">
                            <label>Select Patient *</label>

                            <select
                                name="patientId"
                                value={formData.patientId}
                                onChange={handleChange}
                                required
                                disabled={loadingPatients}
                            >
                                <option value="">
                                    {loadingPatients
                                        ? 'Loading patients...'
                                        : 'Select Patient'}
                                </option>

                                {patients.map(patient => (
                                    <option
                                        key={patient.id}
                                        value={patient.id}
                                    >
                                        {getPatientName(patient)} - {patient.patientCode || `ID ${patient.id}`}
                                    </option>
                                ))}
                            </select>

                            {!loadingPatients && patients.length === 0 && (
                                <small>No patient records available.</small>
                            )}
                        </div>

                        <div className="billing-create-field">
                            <label>Appointment ID (Optional)</label>

                            <input
                                type="number"
                                name="appointmentId"
                                value={formData.appointmentId}
                                onChange={handleChange}
                                placeholder="Enter appointment ID"
                                min="1"
                            />
                        </div>

                    </div>
                </div>

                {/* INVOICE INFORMATION */}
                <div className="billing-create-card billing-create-reveal">

                    <div className="billing-create-card-heading">
                        <FaCalendarAlt />
                        <div>
                            <h5>Invoice Information</h5>
                            <p>Enter invoice number, dates and description.</p>
                        </div>
                    </div>

                    <div className="billing-create-grid">

                        <div className="billing-create-field">
                            <label>Invoice Number *</label>

                            <input
                                type="text"
                                name="invoiceNumber"
                                value={formData.invoiceNumber}
                                onChange={handleChange}
                                placeholder="Enter invoice number (e.g. INV-1002)"
                                required
                            />
                        </div>

                        <div className="billing-create-field">
                            <label>Issue Date *</label>

                            <input
                                type="date"
                                name="issueDate"
                                value={formData.issueDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="billing-create-field">
                            <label>Due Date</label>

                            <input
                                type="date"
                                name="dueDate"
                                value={formData.dueDate}
                                min={formData.issueDate}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="billing-create-field full-width">
                            <label>Description</label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter billing description..."
                                rows="3"
                            />
                        </div>

                        <div className="billing-create-field">
                            <label>Billing Status</label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="PENDING">PENDING</option>
                                <option value="PAID">PAID</option>
                                <option value="PARTIALLY_PAID">PARTIALLY PAID</option>
                            </select>
                        </div>

                    </div>
                </div>

                {/* PAYMENT INFORMATION */}
                <div className="billing-create-card billing-create-reveal">

                    <div className="billing-create-card-heading">
                        <FaMoneyBillWave />
                        <div>
                            <h5>Payment Information</h5>
                            <p>Enter charges, discount and tax.</p>
                        </div>
                    </div>

                    <div className="billing-create-grid">

                        <div className="billing-create-field">
                            <label>Consultation Fee (₹) *</label>

                            <input
                                type="number"
                                name="consultationFee"
                                value={formData.consultationFee}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                placeholder="Enter consultation fee"
                                required
                            />
                        </div>

                        <div className="billing-create-field">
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

                        <div className="billing-create-field">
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

                        <div className="billing-create-field">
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

                    <div className="billing-create-total">
                        <div>
                            <span>Calculated Total Amount</span>
                            <small>Consultation + Charges - Discount + Tax</small>
                        </div>

                        <h3>{formatCurrency(totalAmount)}</h3>
                    </div>

                </div>

                {/* ACTIONS */}
                <div className="billing-create-actions billing-create-reveal">

                    <Link to="/billing" className="billing-create-cancel">
                        <FaTimes /> Cancel
                    </Link>

                    <button
                        type="submit"
                        className="billing-create-submit"
                        disabled={saving || loadingPatients || patients.length === 0}
                    >
                        <FaSave />
                        {saving ? 'Creating Bill...' : 'Save Bill'}
                    </button>

                </div>

            </form>
        </div>
    );
}

export default BillingCreate;
