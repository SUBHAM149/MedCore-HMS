
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    FaBoxes,
    FaSave,
    FaArrowLeft,
    FaBoxOpen
} from 'react-icons/fa';

import inventoryService from '../../services/inventoryService';
import './InventoryCreate.css';

function InventoryCreate() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        itemName: '',
        sku: '',
        category: '',
        quantity: '',
        reorderLevel: '',
        unitPrice: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        const payload = {
            itemName: formData.itemName.trim(),
            sku: formData.sku.trim(),
            category: formData.category.trim(),
            quantity: Number(formData.quantity),
            reorderLevel: Number(formData.reorderLevel),
            unitPrice: Number(formData.unitPrice)
        };

        if (
            !payload.itemName ||
            !payload.sku ||
            formData.quantity === '' ||
            formData.reorderLevel === '' ||
            formData.unitPrice === ''
        ) {
            setError('Please complete all required fields.');
            return;
        }

        if (
            payload.quantity < 0 ||
            payload.reorderLevel < 0 ||
            payload.unitPrice < 0
        ) {
            setError('Quantity, reorder level and unit price cannot be negative.');
            return;
        }

        try {
            setLoading(true);

            await inventoryService.createInventoryItem(payload);

            alert('Inventory item created successfully!');
            navigate('/inventory');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Unable to create inventory item. Please check the details.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="inventory-create-page">

            <div className="inventory-create-header">
                <div>
                    <span className="inventory-create-eyebrow">MEDCORE HMS</span>
                    <h2><FaBoxes /> Add Inventory Item</h2>
                    <p>Register a new hospital inventory record.</p>
                </div>

                <Link to="/inventory" className="inventory-create-back">
                    <FaArrowLeft /> Back to Inventory
                </Link>
            </div>

            <div className="inventory-create-card">
                <div className="inventory-create-card-heading">
                    <div className="inventory-create-icon">
                        <FaBoxOpen />
                    </div>
                    <div>
                        <h3>Inventory Information</h3>
                        <p>Enter the item and stock details below.</p>
                    </div>
                </div>

                {error && (
                    <div className="inventory-create-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="inventory-create-grid">

                        <div className="inventory-create-field">
                            <label>Item Name *</label>
                            <input
                                type="text"
                                name="itemName"
                                placeholder="Enter item name"
                                value={formData.itemName}
                                onChange={handleChange}
                                maxLength="100"
                                required
                            />
                        </div>

                        <div className="inventory-create-field">
                            <label>SKU *</label>
                            <input
                                type="text"
                                name="sku"
                                placeholder="Example: MED-1001"
                                value={formData.sku}
                                onChange={handleChange}
                                maxLength="50"
                                required
                            />
                        </div>

                        <div className="inventory-create-field">
                            <label>Category</label>
                            <input
                                type="text"
                                name="category"
                                placeholder="Example: Medical Supplies"
                                value={formData.category}
                                onChange={handleChange}
                                maxLength="100"
                            />
                        </div>

                        <div className="inventory-create-field">
                            <label>Quantity *</label>
                            <input
                                type="number"
                                name="quantity"
                                placeholder="Enter available quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                min="0"
                                step="1"
                                required
                            />
                        </div>

                        <div className="inventory-create-field">
                            <label>Reorder Level *</label>
                            <input
                                type="number"
                                name="reorderLevel"
                                placeholder="Enter minimum stock level"
                                value={formData.reorderLevel}
                                onChange={handleChange}
                                min="0"
                                step="1"
                                required
                            />
                        </div>

                        <div className="inventory-create-field">
                            <label>Unit Price (₹) *</label>
                            <input
                                type="number"
                                name="unitPrice"
                                placeholder="Enter unit price"
                                value={formData.unitPrice}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                    </div>

                    <div className="inventory-create-note">
                        <strong>Stock information:</strong>
                        <span>
                            Items at or below their reorder level will appear in
                            the Low Stock section.
                        </span>
                    </div>

                    <div className="inventory-create-actions">
                        <Link to="/inventory" className="inventory-cancel-btn">
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="inventory-save-btn"
                            disabled={loading}
                        >
                            <FaSave />
                            {loading ? 'Saving...' : 'Save Inventory Item'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default InventoryCreate;
