
import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';

import {
    FaCapsules,
    FaSave,
    FaArrowLeft,
    FaPills,
    FaBarcode,
    FaTags,
    FaIndustry,
    FaRupeeSign,
    FaBoxes,
    FaCalendarAlt,
    FaToggleOn,
    FaEdit
} from 'react-icons/fa';

import medicineService from '../../services/medicineService';

import {
    useMedicineEditAnimation
} from '../../animations/medicineEditAnimation';

import '../../styles/medicineEdit.css';

function MedicineEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        medicineName: '',
        medicineCode: '',
        category: '',
        manufacturer: '',
        unitPrice: '',
        stockQuantity: '',
        expiryDate: '',
        status: 'ACTIVE'
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const { visible, getItemStyle } =
        useMedicineEditAnimation(loading);

    useEffect(() => {
        const fetchMedicine = async () => {
            try {
                setLoading(true);

                const response = await medicineService.getMedicineById(id);
                const data = response?.data?.data ?? response?.data ?? response;

                setFormData({
                    medicineName: data.medicineName || '',
                    medicineCode: data.medicineCode || '',
                    category: data.category || '',
                    manufacturer: data.manufacturer || '',
                    unitPrice: data.unitPrice ?? '',
                    stockQuantity: data.stockQuantity ?? '',
                    expiryDate: data.expiryDate || '',
                    status: data.status || 'ACTIVE'
                });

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

        fetchMedicine();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (Number(formData.unitPrice) <= 0) {
            setError('Unit price must be greater than zero.');
            return;
        }

        if (
            !Number.isInteger(Number(formData.stockQuantity)) ||
            Number(formData.stockQuantity) < 0
        ) {
            setError('Stock quantity must be a valid non-negative integer.');
            return;
        }

        try {
            setSaving(true);
            setError('');

            await medicineService.updateMedicine(id, {
                ...formData,
                unitPrice: Number(formData.unitPrice),
                stockQuantity: Number(formData.stockQuantity)
            });

            alert('✅ Medicine updated successfully!');
            navigate(`/medicines/${id}`);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to update medicine. Please try again.'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="medicine-edit-loading">
                <div className="medicine-edit-loader">
                    <FaCapsules />
                </div>

                <h5>Loading Medicine...</h5>
                <p>💊 Preparing medicine information</p>
            </div>
        );
    }

    return (
        <div className="medicine-edit-page">

            <div className={`medicine-edit-card ${visible ? 'medicine-edit-visible' : ''}`}>

                {/* Header */}
                <div
                    className="medicine-edit-header"
                    style={getItemStyle(0)}
                >
                    <div className="medicine-edit-header-content">
                        <div className="medicine-edit-main-icon">
                            <FaEdit />
                        </div>

                        <div>
                            <h3>✏️ Edit Medicine</h3>
                            <p>💊 Update medicine and inventory information</p>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="medicine-edit-body">

                    {error && (
                        <div className="medicine-edit-error">
                            ⚠️ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="row g-4">

                            {/* Medicine Name */}
                            <div
                                className="col-md-6 medicine-edit-field"
                                style={getItemStyle(1)}
                            >
                                <label className="form-label">
                                    <FaPills /> Medicine Name *
                                </label>

                                <input
                                    type="text"
                                    name="medicineName"
                                    className="form-control"
                                    placeholder="Enter medicine name"
                                    value={formData.medicineName}
                                    onChange={handleChange}
                                    maxLength={150}
                                    required
                                />
                            </div>

                            {/* Medicine Code */}
                            <div
                                className="col-md-6 medicine-edit-field"
                                style={getItemStyle(2)}
                            >
                                <label className="form-label">
                                    <FaBarcode /> Medicine Code *
                                </label>

                                <input
                                    type="text"
                                    name="medicineCode"
                                    className="form-control"
                                    placeholder="Enter medicine code"
                                    value={formData.medicineCode}
                                    onChange={handleChange}
                                    maxLength={50}
                                    required
                                />
                            </div>

                            {/* Category */}
                            <div
                                className="col-md-6 medicine-edit-field"
                                style={getItemStyle(3)}
                            >
                                <label className="form-label">
                                    <FaTags /> Category
                                </label>

                                <input
                                    type="text"
                                    name="category"
                                    className="form-control"
                                    placeholder="Enter category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    maxLength={100}
                                />
                            </div>

                            {/* Manufacturer */}
                            <div
                                className="col-md-6 medicine-edit-field"
                                style={getItemStyle(4)}
                            >
                                <label className="form-label">
                                    <FaIndustry /> Manufacturer
                                </label>

                                <input
                                    type="text"
                                    name="manufacturer"
                                    className="form-control"
                                    placeholder="Enter manufacturer"
                                    value={formData.manufacturer}
                                    onChange={handleChange}
                                    maxLength={150}
                                />
                            </div>

                            {/* Unit Price */}
                            <div
                                className="col-md-6 medicine-edit-field"
                                style={getItemStyle(5)}
                            >
                                <label className="form-label">
                                    <FaRupeeSign /> Unit Price (₹) *
                                </label>

                                <input
                                    type="number"
                                    name="unitPrice"
                                    className="form-control"
                                    placeholder="Enter unit price"
                                    min="0.01"
                                    step="0.01"
                                    value={formData.unitPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Stock Quantity */}
                            <div
                                className="col-md-6 medicine-edit-field"
                                style={getItemStyle(6)}
                            >
                                <label className="form-label">
                                    <FaBoxes /> Stock Quantity *
                                </label>

                                <input
                                    type="number"
                                    name="stockQuantity"
                                    className="form-control"
                                    placeholder="Enter stock quantity"
                                    min="0"
                                    step="1"
                                    value={formData.stockQuantity}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Expiry Date */}
                            <div
                                className="col-md-6 medicine-edit-field"
                                style={getItemStyle(7)}
                            >
                                <label className="form-label">
                                    <FaCalendarAlt /> Expiry Date
                                </label>

                                <input
                                    type="date"
                                    name="expiryDate"
                                    className="form-control"
                                    value={formData.expiryDate}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Status */}
                            <div
                                className="col-md-6 medicine-edit-field"
                                style={getItemStyle(8)}
                            >
                                <label className="form-label">
                                    <FaToggleOn /> Medicine Status
                                </label>

                                <select
                                    name="status"
                                    className="form-select"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    <option value="ACTIVE">🟢 ACTIVE</option>
                                    <option value="INACTIVE">🔴 INACTIVE</option>
                                </select>
                            </div>

                        </div>

                        {/* Actions */}
                        <div
                            className="medicine-edit-actions"
                            style={getItemStyle(9)}
                        >
                            <button
                                type="submit"
                                className="medicine-edit-save-btn"
                                disabled={saving}
                            >
                                {saving ? (
                                    <>
                                        <span className="spinner-border" />
                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        <FaSave />
                                        Update Medicine 💊
                                    </>
                                )}
                            </button>

                            <Link
                                to={`/medicines/${id}`}
                                className="medicine-edit-cancel-btn"
                            >
                                <FaArrowLeft />
                                Cancel
                            </Link>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default MedicineEdit;
