
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
    FaBoxes,
    FaArrowLeft,
    FaEdit,
    FaBoxOpen,
    FaTag,
    FaRupeeSign,
    FaLayerGroup,
    FaExclamationTriangle
} from 'react-icons/fa';

import inventoryService from '../../services/inventoryService';
import './InventoryDetails.css';

function InventoryDetails() {
    const { id } = useParams();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadDetails = async () => {
            try {
                setLoading(true);
                setError('');

                const data = await inventoryService.getInventoryItemById(id);
                setItem(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    err.response?.data?.error ||
                    'Unable to load inventory details.'
                );
            } finally {
                setLoading(false);
            }
        };

        loadDetails();
    }, [id]);

    const formatCurrency = value =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 2
        }).format(Number(value) || 0);

    const formatDate = value => {
        if (!value) return 'Not available';

        const date = new Date(value);
        return Number.isNaN(date.getTime())
            ? value
            : date.toLocaleString('en-IN');
    };

    if (loading) {
        return (
            <div className="inventory-details-page">
                <div className="inventory-details-message">
                    Loading inventory details...
                </div>
            </div>
        );
    }

    if (error || !item) {
        return (
            <div className="inventory-details-page">
                <div className="inventory-details-error">
                    {error || 'Inventory item not found.'}
                </div>
                <Link to="/inventory" className="inventory-details-back">
                    <FaArrowLeft /> Back to Inventory
                </Link>
            </div>
        );
    }

    const isLowStock =
        Number(item.quantity) <= Number(item.reorderLevel);

    return (
        <div className="inventory-details-page inventory-details-open">

            <div className="inventory-details-header">
                <div>
                    <span className="inventory-details-eyebrow">MEDCORE HMS</span>
                    <h2><FaBoxes /> Inventory Details</h2>
                    <p>Complete stock and item information.</p>
                </div>

                <div className="inventory-details-header-actions">
                    <Link to="/inventory" className="inventory-details-back">
                        <FaArrowLeft /> Back
                    </Link>

                    <Link
                        to={`/inventory/${item.id}/edit`}
                        className="inventory-details-edit"
                    >
                        <FaEdit /> Edit Item
                    </Link>
                </div>
            </div>

            <div className="inventory-details-profile">
                <div className="inventory-details-profile-icon">
                    <FaBoxOpen />
                </div>

                <div className="inventory-details-profile-info">
                    <h3>{item.itemName}</h3>
                    <p>SKU: {item.sku}</p>
                    <span className={`inventory-details-status ${
                        String(item.status || 'ACTIVE').toLowerCase()
                    }`}>
                        {item.status || 'ACTIVE'}
                    </span>
                </div>
            </div>

            <div className="inventory-details-grid">

                <div className="inventory-details-card">
                    <span className="inventory-details-label">
                        <FaTag /> Item ID
                    </span>
                    <h3>#{item.id}</h3>
                </div>

                <div className="inventory-details-card">
                    <span className="inventory-details-label">
                        <FaLayerGroup /> Category
                    </span>
                    <h3>{item.category || 'Not specified'}</h3>
                </div>

                <div className="inventory-details-card">
                    <span className="inventory-details-label">
                        <FaBoxes /> Available Quantity
                    </span>
                    <h3>{item.quantity}</h3>
                </div>

                <div className="inventory-details-card">
                    <span className="inventory-details-label">
                        <FaExclamationTriangle /> Reorder Level
                    </span>
                    <h3>{item.reorderLevel}</h3>
                </div>

                <div className="inventory-details-card">
                    <span className="inventory-details-label">
                        <FaRupeeSign /> Unit Price
                    </span>
                    <h3>{formatCurrency(item.unitPrice)}</h3>
                </div>

                <div className="inventory-details-card">
                    <span className="inventory-details-label">
                        <FaRupeeSign /> Total Stock Value
                    </span>
                    <h3>
                        {formatCurrency(
                            Number(item.quantity) * Number(item.unitPrice)
                        )}
                    </h3>
                </div>
            </div>

            <div className={`inventory-details-stock-alert ${
                isLowStock ? 'low' : 'healthy'
            }`}>
                {isLowStock ? (
                    <>
                        <FaExclamationTriangle />
                        <div>
                            <strong>Low Stock Alert</strong>
                            <p>
                                Available quantity is at or below the reorder level.
                                Consider restocking this item.
                            </p>
                        </div>
                    </>
                ) : (
                    <>
                        <FaBoxes />
                        <div>
                            <strong>Stock Level Healthy</strong>
                            <p>The available quantity is above the reorder level.</p>
                        </div>
                    </>
                )}
            </div>

            <div className="inventory-details-date-card">
                <h3>Record Information</h3>

                <div>
                    <span>Created At</span>
                    <strong>{formatDate(item.createdAt)}</strong>
                </div>

                <div>
                    <span>Last Updated</span>
                    <strong>{formatDate(item.updatedAt)}</strong>
                </div>
            </div>
        </div>
    );
}

export default InventoryDetails;
