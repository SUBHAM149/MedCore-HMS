
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaCapsules,
    FaPlus,
    FaSearch,
    FaSyncAlt,
    FaBoxes,
    FaExclamationTriangle,
    FaCalendarTimes,
    FaEye,
    FaPills,
    FaIndustry,
    FaMoneyBillWave
} from 'react-icons/fa';

import medicineService from '../../services/medicineService';
import { useMedicineListAnimation } from '../../animations/medicineListAnimation';
import '../../styles/medicineList.css';

function MedicineList() {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    const { visible, getItemStyle } = useMedicineListAnimation(loading);

    const fetchMedicines = async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const response = await medicineService.getAllMedicines();

            const data = response?.data?.data
                ?? response?.data
                ?? response;

            const medicineList = Array.isArray(data)
                ? data
                : data?.content || data?.medicines || [];

            setMedicines(medicineList);
            setError('');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Failed to load medicines. Please try again.'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchMedicines();
    }, []);

    const filteredMedicines = useMemo(() => {
        const searchText = search.toLowerCase().trim();

        if (!searchText) return medicines;

        return medicines.filter(medicine => {
            const values = [
                medicine.medicineCode,
                medicine.medicineName,
                medicine.category,
                medicine.manufacturer,
                medicine.status
            ];

            return values
                .filter(Boolean)
                .join(' ')
                .toLowerCase()
                .includes(searchText);
        });
    }, [medicines, search]);

    const totalStock = medicines.reduce(
        (total, medicine) => total + Number(medicine.stockQuantity || 0),
        0
    );

    const lowStock = medicines.filter(
        medicine => Number(medicine.stockQuantity || 0) <= 10
    ).length;

    const expiredMedicines = medicines.filter(medicine => {
        if (!medicine.expiryDate) return false;

        const expiry = new Date(`${medicine.expiryDate}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return expiry < today;
    }).length;

    const getStockStatus = (quantity) => {
        const stock = Number(quantity || 0);

        if (stock <= 0) {
            return { label: 'Out of Stock', className: 'out-stock' };
        }

        if (stock <= 10) {
            return { label: 'Low Stock', className: 'low-stock' };
        }

        return { label: 'Available', className: 'available' };
    };

    const getExpiryStatus = (date) => {
        if (!date) return { label: 'Not Set', className: 'expiry-normal' };

        const expiry = new Date(`${date}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const days = Math.ceil((expiry - today) / 86400000);

        if (days < 0) {
            return { label: 'Expired', className: 'expiry-danger' };
        }

        if (days <= 30) {
            return { label: 'Expiring Soon', className: 'expiry-warning' };
        }

        return { label: 'Valid', className: 'expiry-normal' };
    };

    const formatDate = (date) => {
        if (!date) return '-';

        return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN');
    };

    const formatPrice = (price) =>
        `₹${Number(price || 0).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    if (loading) {
        return (
            <div className="medicine-loading">
                <div className="medicine-loader">
                    <FaCapsules />
                </div>
                <h5>Loading Medicine Inventory...</h5>
                <p>💊 Preparing your pharmacy dashboard</p>
            </div>
        );
    }

    return (
        <div className={`medicine-page ${visible ? 'medicine-visible' : ''}`}>

            {/* HEADER */}
            <div className="medicine-header" style={getItemStyle(0)}>
                <div>
                    <span className="medicine-overline">
                        💊 PHARMACY MANAGEMENT
                    </span>

                    <h2>
                        <FaCapsules /> Medicine Management
                    </h2>

                    <p>Manage hospital medicines, stock and expiry dates.</p>
                </div>

                <div className="medicine-header-actions">
                    <button
                        className="medicine-refresh-btn"
                        onClick={() => fetchMedicines(true)}
                        disabled={refreshing}
                    >
                        <FaSyncAlt className={refreshing ? 'medicine-spin' : ''} />
                        {refreshing ? 'Refreshing...' : 'Refresh'}
                    </button>

                    <Link to="/medicines/register" className="medicine-add-btn">
                        <FaPlus /> Add Medicine
                    </Link>
                </div>
            </div>

            {error && (
                <div className="medicine-error">
                    <FaExclamationTriangle /> {error}
                    <button onClick={() => fetchMedicines(true)}>
                        Retry
                    </button>
                </div>
            )}

            {/* STATISTICS */}
            <div className="medicine-stats-grid">

                <div className="medicine-stat-card" style={getItemStyle(1)}>
                    <div className="medicine-stat-icon blue">
                        <FaPills />
                    </div>
                    <div>
                        <span>Total Medicines</span>
                        <h3>{medicines.length}</h3>
                        <small>💊 Registered products</small>
                    </div>
                </div>

                <div className="medicine-stat-card" style={getItemStyle(2)}>
                    <div className="medicine-stat-icon cyan">
                        <FaBoxes />
                    </div>
                    <div>
                        <span>Total Stock Units</span>
                        <h3>{totalStock.toLocaleString('en-IN')}</h3>
                        <small>📦 Available inventory units</small>
                    </div>
                </div>

                <div className="medicine-stat-card" style={getItemStyle(3)}>
                    <div className="medicine-stat-icon orange">
                        <FaExclamationTriangle />
                    </div>
                    <div>
                        <span>Low Stock Items</span>
                        <h3>{lowStock}</h3>
                        <small>⚠️ Stock at or below 10</small>
                    </div>
                </div>

                <div className="medicine-stat-card" style={getItemStyle(4)}>
                    <div className="medicine-stat-icon red">
                        <FaCalendarTimes />
                    </div>
                    <div>
                        <span>Expired Medicines</span>
                        <h3>{expiredMedicines}</h3>
                        <small>📅 Check expiry status</small>
                    </div>
                </div>

            </div>

            {/* MEDICINE TABLE */}
            <div className="medicine-table-card" style={getItemStyle(5)}>

                <div className="medicine-table-header">
                    <div>
                        <h4>📋 Medicine Inventory</h4>
                        <p>View and monitor registered medicines.</p>
                    </div>

                    <div className="medicine-search">
                        <FaSearch />
                        <input
                            type="text"
                            placeholder="Search medicine, code, category..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="medicine-table-responsive">
                    <table className="medicine-table">
                        <thead>
                            <tr>
                                <th>Medicine Code</th>
                                <th>Medicine Name</th>
                                <th>Category</th>
                                <th>Manufacturer</th>
                                <th>Stock</th>
                                <th>Price</th>
                                <th>Expiry Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredMedicines.length > 0 ? (
                                filteredMedicines.map((medicine, index) => {
                                    const stockStatus = getStockStatus(
                                        medicine.stockQuantity
                                    );

                                    const expiryStatus = getExpiryStatus(
                                        medicine.expiryDate
                                    );

                                    return (
                                        <tr
                                            key={medicine.id}
                                            style={getItemStyle(index + 6)}
                                        >
                                            <td>
                                                <span className="medicine-code">
                                                    {medicine.medicineCode || '-'}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="medicine-name">
                                                    <FaCapsules />
                                                    {medicine.medicineName || 'Unnamed Medicine'}
                                                </div>
                                            </td>

                                            <td>{medicine.category || '-'}</td>

                                            <td>
                                                <span className="medicine-manufacturer">
                                                    <FaIndustry />
                                                    {medicine.manufacturer || '-'}
                                                </span>
                                            </td>

                                            <td>
                                                <strong className="medicine-stock">
                                                    {medicine.stockQuantity ?? 0}
                                                </strong>
                                            </td>

                                            <td className="medicine-price">
                                                {formatPrice(medicine.unitPrice)}
                                            </td>

                                            <td>
                                                <div>{formatDate(medicine.expiryDate)}</div>
                                                <span className={`medicine-expiry-badge ${expiryStatus.className}`}>
                                                    {expiryStatus.label}
                                                </span>
                                            </td>

                                            <td>
                                                <span className={`medicine-status ${stockStatus.className}`}>
                                                    {stockStatus.label}
                                                </span>
                                            </td>

                                            <td>
                                                <Link
                                                    to={`/medicines/${medicine.id}`}
                                                    className="medicine-view-btn"
                                                >
                                                    <FaEye /> View
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="9" className="medicine-empty">
                                        <FaCapsules />
                                        <h5>No medicines found</h5>
                                        <p>🔍 Try another search or add a new medicine.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="medicine-table-footer">
                    <span>
                        Showing {filteredMedicines.length} of {medicines.length} medicines
                    </span>
                    <span>💙 MedCore HMS Pharmacy</span>
                </div>

            </div>
        </div>
    );
}

export default MedicineList;
