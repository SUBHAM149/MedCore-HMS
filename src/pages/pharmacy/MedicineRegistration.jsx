
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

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
    FaToggleOn
} from 'react-icons/fa';

import medicineService from '../../services/medicineService';

import {
    useMedicineRegistrationAnimation
} from '../../animations/medicineRegistrationAnimation';

import '../../styles/medicineRegistration.css';

function MedicineRegistration() {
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

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { visible, getItemStyle } =
        useMedicineRegistrationAnimation(loading);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');

            await medicineService.createMedicine({
                ...formData,
                unitPrice: Number(formData.unitPrice),
                stockQuantity: Number(formData.stockQuantity)
            });

            alert('💊 Medicine registered successfully!');
            navigate('/medicines');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to register medicine. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="medicine-registration-page">

            <div className={`medicine-registration-card ${visible ? 'medicine-visible' : ''}`}>

                {/* Header */}
                <div
                    className="medicine-registration-header"
                    style={getItemStyle(0)}
                >
                    <div className="d-flex align-items-center gap-3">
                        <div className="medicine-registration-icon">
                            <FaCapsules />
                        </div>

                        <div>
                            <h3>💊 Register New Medicine</h3>
                            <p>
                                ✨ Add medicine details to your pharmacy inventory
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form Body */}
                <div className="medicine-registration-body">

                    {error && (
                        <div className="medicine-registration-error mb-4">
                            ⚠️ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="row g-4">

                            {/* Medicine Name */}
                            <div
                                className="col-md-6 medicine-form-field"
                                style={getItemStyle(1)}
                            >
                                <label className="form-label">
                                    <FaPills className="me-2" />
                                    Medicine Name *
                                </label>

                                <input
                                    type="text"
                                    name="medicineName"
                                    className="form-control"
                                    placeholder="Enter medicine name"
                                    value={formData.medicineName}
                                    onChange={handleChange}
                                    required
                                    maxLength={150}
                                />
                            </div>

                            {/* Medicine Code */}
                            <div
                                className="col-md-6 medicine-form-field"
                                style={getItemStyle(2)}
                            >
                                <label className="form-label">
                                    <FaBarcode className="me-2" />
                                    Medicine Code *
                                </label>

                                <input
                                    type="text"
                                    name="medicineCode"
                                    className="form-control"
                                    placeholder="Example: MED-1001"
                                    value={formData.medicineCode}
                                    onChange={handleChange}
                                    required
                                    maxLength={50}
                                />
                            </div>

                            {/* Category */}
                            <div
                                className="col-md-6 medicine-form-field"
                                style={getItemStyle(3)}
                            >
                                <label className="form-label">
                                    <FaTags className="me-2" />
                                    Category
                                </label>

                                <input
                                    type="text"
                                    name="category"
                                    className="form-control"
                                    placeholder="Example: Antibiotic"
                                    value={formData.category}
                                    onChange={handleChange}
                                    maxLength={100}
                                />
                            </div>

                            {/* Manufacturer */}
                            <div
                                className="col-md-6 medicine-form-field"
                                style={getItemStyle(4)}
                            >
                                <label className="form-label">
                                    <FaIndustry className="me-2" />
                                    Manufacturer
                                </label>

                                <input
                                    type="text"
                                    name="manufacturer"
                                    className="form-control"
                                    placeholder="Enter manufacturer name"
                                    value={formData.manufacturer}
                                    onChange={handleChange}
                                    maxLength={150}
                                />
                            </div>

                            {/* Unit Price */}
                            <div
                                className="col-md-6 medicine-form-field"
                                style={getItemStyle(5)}
                            >
                                <label className="form-label">
                                    <FaRupeeSign className="me-2" />
                                    Unit Price (₹) *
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
                                className="col-md-6 medicine-form-field"
                                style={getItemStyle(6)}
                            >
                                <label className="form-label">
                                    <FaBoxes className="me-2" />
                                    Stock Quantity *
                                </label>

                                <input
                                    type="number"
                                    name="stockQuantity"
                                    className="form-control"
                                    placeholder="Enter available stock"
                                    min="0"
                                    step="1"
                                    value={formData.stockQuantity}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Expiry Date */}
                            <div
                                className="col-md-6 medicine-form-field"
                                style={getItemStyle(7)}
                            >
                                <label className="form-label">
                                    <FaCalendarAlt className="me-2" />
                                    Expiry Date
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
                                className="col-md-6 medicine-form-field"
                                style={getItemStyle(8)}
                            >
                                <label className="form-label">
                                    <FaToggleOn className="me-2" />
                                    Medicine Status
                                </label>

                                <select
                                    name="status"
                                    className="form-select"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    <option value="ACTIVE">
                                        🟢 ACTIVE
                                    </option>

                                    <option value="INACTIVE">
                                        🔴 INACTIVE
                                    </option>
                                </select>
                            </div>

                        </div>

                        {/* Buttons */}
                        <div
                            className="medicine-registration-actions"
                            style={getItemStyle(9)}
                        >
                            <button
                                type="submit"
                                className="medicine-register-btn"
                                disabled={loading}
                            >
                                {loading ? (
                                    <span className="medicine-registration-loading">
                                        <span className="spinner-border" />
                                        Saving Medicine...
                                    </span>
                                ) : (
                                    <>
                                        <FaSave />
                                        Register Medicine 💊
                                    </>
                                )}
                            </button>

                            <Link
                                to="/medicines"
                                className="medicine-cancel-btn"
                            >
                                <FaArrowLeft />
                                Back to Medicines
                            </Link>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default MedicineRegistration;
