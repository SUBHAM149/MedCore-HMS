
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
    FaCapsules,
    FaArrowLeft,
    FaEdit,
    FaBarcode,
    FaTags,
    FaIndustry,
    FaRupeeSign,
    FaBoxes,
    FaCalendarAlt,
    FaCheckCircle,
    FaPlus,
    FaMinus,
    FaSyncAlt,
    FaPills,
    FaExclamationTriangle
} from 'react-icons/fa';

import medicineService from '../../services/medicineService';

import {
    useMedicineDetailsAnimation
} from '../../animations/medicineDetailsAnimation';

import '../../styles/medicineDetails.css';

function MedicineDetails() {
    const { id } = useParams();

    const [medicine, setMedicine] = useState(null);
    const [quantity, setQuantity] = useState('');
    const [loading, setLoading] = useState(true);
    const [stockUpdating, setStockUpdating] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const { visible, getItemStyle } =
        useMedicineDetailsAnimation(loading);

    const fetchMedicine = async (showLoader = true) => {
        try {
            if (showLoader) {
                setLoading(true);
            }

            const response = await medicineService.getMedicineById(id);
            const data = response?.data?.data ?? response?.data ?? response;

            setMedicine(data);
            setError('');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to load medicine details.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMedicine();
    }, [id]);

    const handleStock = async (action) => {
        const amount = Number(quantity);

        if (!Number.isInteger(amount) || amount <= 0) {
            setError('Please enter a valid positive quantity.');
            setSuccess('');
            return;
        }

        if (
            action === 'reduce' &&
            amount > Number(medicine?.stockQuantity || 0)
        ) {
            setError('Quantity cannot exceed available stock.');
            setSuccess('');
            return;
        }

        try {
            setStockUpdating(true);
            setError('');
            setSuccess('');

            if (action === 'add') {
                await medicineService.addStock(id, amount);
                setSuccess(`✅ ${amount} units added successfully!`);
            } else {
                await medicineService.reduceStock(id, amount);
                setSuccess(`✅ ${amount} units reduced successfully!`);
            }

            setQuantity('');
            await fetchMedicine(false);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Stock update failed. Please try again.'
            );
        } finally {
            setStockUpdating(false);
        }
    };

    const formatPrice = (price) => {
        return Number(price || 0).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    const formatDate = (date) => {
        if (!date) return '-';

        return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    const getStockStatus = () => {
        const stock = Number(medicine?.stockQuantity || 0);

        if (stock <= 0) {
            return {
                label: 'Out of Stock',
                className: 'medicine-stock-danger'
            };
        }

        if (stock <= 10) {
            return {
                label: 'Low Stock',
                className: 'medicine-stock-warning'
            };
        }

        return {
            label: 'Available',
            className: 'medicine-stock-success'
        };
    };

    if (loading) {
        return (
            <div className="medicine-details-loading">
                <div className="medicine-details-loader">
                    <FaCapsules />
                </div>
                <h5>Loading Medicine Details...</h5>
                <p>💊 Preparing medicine information</p>
            </div>
        );
    }

    if (!medicine) {
        return (
            <div className="medicine-details-page">
                <div className="medicine-details-error-card">
                    <FaExclamationTriangle />
                    <h4>Medicine Not Found</h4>
                    <p>{error || 'Medicine details are unavailable.'}</p>

                    <Link to="/medicines" className="medicine-details-back">
                        <FaArrowLeft /> Back to Medicines
                    </Link>
                </div>
            </div>
        );
    }

    const stockStatus = getStockStatus();

    return (
        <div className="medicine-details-page">

            {/* Page Header */}
            <div
                className="medicine-details-header"
                style={getItemStyle(0)}
            >
                <div className="medicine-details-heading">
                    <div className="medicine-details-main-icon">
                        <FaCapsules />
                    </div>

                    <div>
                        <h2>💊 Medicine Details</h2>
                        <p>View medicine information and manage inventory</p>
                    </div>
                </div>

                <div className="medicine-details-header-actions">
                    <Link
                        to={`/medicines/${id}/edit`}
                        className="medicine-details-edit-btn"
                    >
                        <FaEdit /> Edit Medicine
                    </Link>

                    <Link
                        to="/medicines"
                        className="medicine-details-back"
                    >
                        <FaArrowLeft /> Back
                    </Link>
                </div>
            </div>

            {/* Alerts */}
            {error && (
                <div className="medicine-details-alert error-alert">
                    <FaExclamationTriangle />
                    {error}
                </div>
            )}

            {success && (
                <div className="medicine-details-alert success-alert">
                    <FaCheckCircle />
                    {success}
                </div>
            )}

            {/* Medicine Information */}
            <div
                className="medicine-details-card"
                style={getItemStyle(1)}
            >
                <div className="medicine-details-card-header">
                    <div>
                        <h4>
                            <FaPills /> Medicine Information
                        </h4>
                        <p>📋 Complete medicine profile</p>
                    </div>

                    <span className={`medicine-status-badge ${
                        medicine.status === 'ACTIVE'
                            ? 'status-active'
                            : 'status-inactive'
                    }`}>
                        {medicine.status === 'ACTIVE' ? '🟢' : '🔴'} {medicine.status}
                    </span>
                </div>

                <div className="medicine-details-title">
                    <div className="medicine-title-icon">
                        <FaCapsules />
                    </div>

                    <div>
                        <h3>{medicine.medicineName}</h3>
                        <span>{medicine.medicineCode}</span>
                    </div>
                </div>

                <div className="row g-4">

                    <div
                        className="col-md-6 col-lg-4"
                        style={getItemStyle(2)}
                    >
                        <div className="medicine-info-item">
                            <FaBarcode />
                            <div>
                                <label>Medicine Code</label>
                                <strong>{medicine.medicineCode || '-'}</strong>
                            </div>
                        </div>
                    </div>

                    <div
                        className="col-md-6 col-lg-4"
                        style={getItemStyle(3)}
                    >
                        <div className="medicine-info-item">
                            <FaTags />
                            <div>
                                <label>Category</label>
                                <strong>{medicine.category || '-'}</strong>
                            </div>
                        </div>
                    </div>

                    <div
                        className="col-md-6 col-lg-4"
                        style={getItemStyle(4)}
                    >
                        <div className="medicine-info-item">
                            <FaIndustry />
                            <div>
                                <label>Manufacturer</label>
                                <strong>{medicine.manufacturer || '-'}</strong>
                            </div>
                        </div>
                    </div>

                    <div
                        className="col-md-6 col-lg-4"
                        style={getItemStyle(5)}
                    >
                        <div className="medicine-info-item">
                            <FaRupeeSign />
                            <div>
                                <label>Unit Price</label>
                                <strong>₹{formatPrice(medicine.unitPrice)}</strong>
                            </div>
                        </div>
                    </div>

                    <div
                        className="col-md-6 col-lg-4"
                        style={getItemStyle(6)}
                    >
                        <div className="medicine-info-item">
                            <FaBoxes />
                            <div>
                                <label>Available Stock</label>
                                <strong>{medicine.stockQuantity ?? 0} Units</strong>
                            </div>
                        </div>
                    </div>

                    <div
                        className="col-md-6 col-lg-4"
                        style={getItemStyle(7)}
                    >
                        <div className="medicine-info-item">
                            <FaCalendarAlt />
                            <div>
                                <label>Expiry Date</label>
                                <strong>{formatDate(medicine.expiryDate)}</strong>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Stock Status */}
                <div className="medicine-stock-overview">
                    <div>
                        <span>📦 Current Stock Status</span>
                        <strong>{medicine.stockQuantity ?? 0} Units</strong>
                    </div>

                    <span className={`medicine-stock-badge ${stockStatus.className}`}>
                        {stockStatus.label}
                    </span>
                </div>
            </div>

            {/* Stock Management */}
            <div
                className="medicine-stock-card"
                style={getItemStyle(8)}
            >
                <div className="medicine-stock-card-header">
                    <div className="medicine-stock-icon">
                        <FaBoxes />
                    </div>

                    <div>
                        <h4>📦 Manage Medicine Stock</h4>
                        <p>Update available medicine inventory</p>
                    </div>
                </div>

                <div className="medicine-stock-form">

                    <div className="medicine-stock-input">
                        <label>Enter Quantity</label>

                        <input
                            type="number"
                            min="1"
                            step="1"
                            value={quantity}
                            onChange={(e) => {
                                setQuantity(e.target.value);
                                setError('');
                                setSuccess('');
                            }}
                            placeholder="Enter quantity..."
                            disabled={stockUpdating}
                        />

                        <small>💡 Enter the number of units to update.</small>
                    </div>

                    <button
                        type="button"
                        className="medicine-add-stock-btn"
                        onClick={() => handleStock('add')}
                        disabled={stockUpdating}
                    >
                        <FaPlus />
                        Add Stock
                    </button>

                    <button
                        type="button"
                        className="medicine-reduce-stock-btn"
                        onClick={() => handleStock('reduce')}
                        disabled={stockUpdating}
                    >
                        <FaMinus />
                        Reduce Stock
                    </button>

                    <button
                        type="button"
                        className="medicine-refresh-btn"
                        onClick={() => fetchMedicine()}
                        disabled={stockUpdating}
                        title="Refresh medicine details"
                    >
                        <FaSyncAlt />
                    </button>
                </div>

                {stockUpdating && (
                    <div className="medicine-stock-updating">
                        <span className="spinner-border" />
                        Updating medicine stock...
                    </div>
                )}
            </div>

        </div>
    );
}

export default MedicineDetails;
