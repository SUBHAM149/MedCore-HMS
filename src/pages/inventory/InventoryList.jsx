
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaBoxes,
    FaSearch,
    FaPlus,
    FaExclamationTriangle,
    FaSyncAlt,
    FaEye,
    FaEdit
} from 'react-icons/fa';

import inventoryService from '../../services/inventoryService';
import './InventoryList.css';

function InventoryList() {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [lowStockOnly, setLowStockOnly] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadItems = async () => {
        try {
            setLoading(true);
            setError('');

            let data;

            if (lowStockOnly) {
                data = await inventoryService.getLowStockItems();
            } else if (category.trim()) {
                data = await inventoryService.getItemsByCategory(category.trim());
            } else if (search.trim()) {
                data = await inventoryService.searchInventoryItems(search.trim());
            } else {
                data = await inventoryService.getAllInventoryItems();
            }

            setItems(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                'Unable to load inventory items.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadItems();
    }, [lowStockOnly, category, search]);

    const categories = useMemo(
        () => [...new Set(items.map(item => item.category).filter(Boolean))],
        [items]
    );

    const totalQuantity = items.reduce(
        (total, item) => total + (Number(item.quantity) || 0), 0
    );

    const lowStockCount = items.filter(
        item => Number(item.quantity) <= Number(item.reorderLevel)
    ).length;

    const inventoryValue = items.reduce(
        (total, item) =>
            total + (Number(item.quantity) * Number(item.unitPrice)),
        0
    );

    const formatCurrency = value =>
        new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 2
        }).format(value || 0);

    const handleCategoryChange = value => {
        setLowStockOnly(false);
        setCategory(value);
    };

    const handleSearchChange = value => {
        setLowStockOnly(false);
        setCategory('');
        setSearch(value);
    };

    return (
        <div className="inventory-page inventory-soft-open">

            <div className="inventory-header">
                <div>
                    <span className="inventory-eyebrow">MEDCORE HMS</span>
                    <h2><FaBoxes /> Inventory Management</h2>
                    <p>Manage hospital stock, supplies and inventory records.</p>
                </div>

                <Link to="/inventory/create" className="inventory-add-btn">
                    <FaPlus /> Add Inventory Item
                </Link>
            </div>

            <div className="inventory-stats">
                <div className="inventory-stat-card">
                    <span>Total Items</span>
                    <h3>{items.length}</h3>
                    <FaBoxes />
                </div>

                <div className="inventory-stat-card">
                    <span>Total Quantity</span>
                    <h3>{totalQuantity}</h3>
                    <FaBoxes />
                </div>

                <div className="inventory-stat-card">
                    <span>Low Stock Items</span>
                    <h3>{lowStockCount}</h3>
                    <FaExclamationTriangle />
                </div>

                <div className="inventory-stat-card">
                    <span>Stock Value</span>
                    <h3>{formatCurrency(inventoryValue)}</h3>
                    <FaBoxes />
                </div>
            </div>

            <div className="inventory-toolbar">
                <div className="inventory-search">
                    <FaSearch />
                    <input
                        type="text"
                        placeholder="Search by item name..."
                        value={search}
                        onChange={e => handleSearchChange(e.target.value)}
                    />
                </div>

                <select
                    value={category}
                    onChange={e => handleCategoryChange(e.target.value)}
                >
                    <option value="">All Categories</option>
                    {categories.map((itemCategory, index) => (
                        <option key={index} value={itemCategory}>
                            {itemCategory}
                        </option>
                    ))}
                </select>

                <button
                    type="button"
                    className={lowStockOnly ? 'inventory-filter active' : 'inventory-filter'}
                    onClick={() => {
                        setSearch('');
                        setCategory('');
                        setLowStockOnly(!lowStockOnly);
                    }}
                >
                    <FaExclamationTriangle /> Low Stock
                </button>

                <button
                    type="button"
                    className="inventory-refresh-btn"
                    onClick={loadItems}
                >
                    <FaSyncAlt /> Refresh
                </button>
            </div>

            {error && <div className="inventory-error">{error}</div>}

            <div className="inventory-table-card">
                <div className="inventory-table-heading">
                    <h3>Inventory Records</h3>
                    <span>{items.length} records</span>
                </div>

                {loading ? (
                    <div className="inventory-message">Loading inventory...</div>
                ) : items.length === 0 ? (
                    <div className="inventory-message">
                        No inventory records found.
                    </div>
                ) : (
                    <div className="inventory-table-wrapper">
                        <table className="inventory-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Item Name</th>
                                    <th>SKU</th>
                                    <th>Category</th>
                                    <th>Quantity</th>
                                    <th>Reorder Level</th>
                                    <th>Unit Price</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {items.map(item => {
                                    const isLowStock =
                                        Number(item.quantity) <= Number(item.reorderLevel);

                                    return (
                                        <tr key={item.id}>
                                            <td>#{item.id}</td>
                                            <td className="inventory-item-name">
                                                {item.itemName}
                                            </td>
                                            <td>{item.sku}</td>
                                            <td>{item.category || '—'}</td>
                                            <td>
                                                <span className={
                                                    isLowStock
                                                        ? 'inventory-stock low'
                                                        : 'inventory-stock'
                                                }>
                                                    {item.quantity}
                                                </span>
                                            </td>
                                            <td>{item.reorderLevel}</td>
                                            <td>{formatCurrency(item.unitPrice)}</td>
                                            <td>
                                                <span className={`inventory-status ${
                                                    String(item.status || 'ACTIVE').toLowerCase()
                                                }`}>
                                                    {item.status || 'ACTIVE'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="inventory-actions">
                                                    <Link
                                                        to={`/inventory/${item.id}`}
                                                        title="View"
                                                    >
                                                        <FaEye />
                                                    </Link>

                                                    <Link
                                                        to={`/inventory/${item.id}/edit`}
                                                        title="Edit"
                                                    >
                                                        <FaEdit />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default InventoryList;
