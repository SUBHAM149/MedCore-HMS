
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
    FaBoxes,
    FaSave,
    FaArrowLeft,
    FaEdit
} from 'react-icons/fa';

import inventoryService from '../../services/inventoryService';
import './InventoryEdit.css';

function InventoryEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        itemName: '',
        sku: '',
        category: '',
        quantity: '',
        reorderLevel: '',
        unitPrice: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadItem = async () => {
            try {
                setLoading(true);
                setError('');

                const data = await inventoryService.getInventoryItemById(id);

                setFormData({
                    itemName: data.itemName || '',
                    sku: data.sku || '',
                    category: data.category || '',
                    quantity: data.quantity ?? '',
                    reorderLevel: data.reorderLevel ?? '',
                    unitPrice: data.unitPrice ?? ''
                });
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    err.response?.data?.error ||
                    'Unable to load inventory item.'
                );
            } finally {
                setLoading(false);
            }
        };

        loadItem();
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
            setError('Values cannot be negative.');
            return;
        }

        try {
            setSaving(true);

            await inventoryService.updateInventoryItem(id, payload);

            alert('Inventory item updated successfully!');
            navigate(`/inventory/${id}`);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Unable to update inventory item.'
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="inventory-edit-page">
                <div className="inventory-edit-message">
                    Loading inventory item...
                </div>
            </div>
        );
    }

    return (
        <div className="inventory-edit-page inventory-edit-open">

            <div className="inventory-edit-header">
                <div>
                    <span className="inventory-edit-eyebrow">MEDCORE HMS</span>
                    <h2><FaEdit /> Edit Inventory Item</h2>
                    <p>Update item information and stock details.</p>
                </div>

                <Link
                    to={`/inventory/${id}`}
                    className="inventory-edit-back"
                >
                    <FaArrowLeft /> Back to Details
                </Link>
            </div>

            <div className="inventory-edit-card">
                <div className="inventory-edit-card-heading">
                    <div className="inventory-edit-icon">
                        <FaBoxes />
                    </div>
                    <div>
                        <h3>Update Inventory Information</h3>
                        <p>Modify the fields below and save your changes.</p>
                    </div>
                </div>

                {error && (
                    <div className="inventory-edit-error">{error}</div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="inventory-edit-grid">

                        <div className="inventory-edit-field">
                            <label>Item Name *</label>
                            <input
                                type="text"
                                name="itemName"
                                value={formData.itemName}
                                onChange={handleChange}
                                maxLength="100"
                                required
                            />
                        </div>

                        <div className="inventory-edit-field">
                            <label>SKU *</label>
                            <input
                                type="text"
                                name="sku"
                                value={formData.sku}
                                onChange={handleChange}
                                maxLength="50"
                                required
                            />
                        </div>

                        <div className="inventory-edit-field">
                            <label>Category</label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                maxLength="100"
                            />
                        </div>

                        <div className="inventory-edit-field">
                            <label>Quantity *</label>
                            <input
                                type="number"
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleChange}
                                min="0"
                                step="1"
                                required
                            />
                        </div>

                        <div className="inventory-edit-field">
                            <label>Reorder Level *</label>
                            <input
                                type="number"
                                name="reorderLevel"
                                value={formData.reorderLevel}
                                onChange={handleChange}
                                min="0"
                                step="1"
                                required
                            />
                        </div>

                        <div className="inventory-edit-field">
                            <label>Unit Price (₹) *</label>
                            <input
                                type="number"
                                name="unitPrice"
                                value={formData.unitPrice}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                    </div>

                    <div className="inventory-edit-actions">
                        <Link
                            to={`/inventory/${id}`}
                            className="inventory-edit-cancel"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="inventory-edit-save"
                            disabled={saving}
                        >
                            <FaSave />
                            {saving ? 'Updating...' : 'Update Inventory Item'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default InventoryEdit;
