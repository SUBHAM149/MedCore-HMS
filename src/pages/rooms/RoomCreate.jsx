
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBed, FaSave, FaArrowLeft } from 'react-icons/fa';

import roomService from '../../services/roomService';
import './RoomCreate.css';

function RoomCreate() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        roomNumber: '',
        roomType: 'GENERAL',
        floorNumber: '',
        capacity: '',
        occupiedBeds: 0,
        roomCharge: '',
        description: '',
        status: 'ACTIVE'
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const roomTypes = [
        'GENERAL',
        'PRIVATE',
        'SEMI_PRIVATE',
        'ICU',
        'EMERGENCY',
        'OPERATION_THEATRE',
        'DELUXE'
    ];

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

        if (Number(formData.occupiedBeds) > Number(formData.capacity)) {
            setError('Occupied beds cannot exceed room capacity.');
            return;
        }

        try {
            setLoading(true);

            await roomService.createRoom({
                ...formData,
                floorNumber: Number(formData.floorNumber),
                capacity: Number(formData.capacity),
                occupiedBeds: Number(formData.occupiedBeds),
                roomCharge: Number(formData.roomCharge)
            });

            navigate('/rooms');
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to create room. Please check your details.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="room-create-page">
            <div className="room-create-header">
                <div>
                    <span className="room-create-eyebrow">MEDCORE HMS / ROOMS</span>
                    <h1><FaBed /> Register New Room</h1>
                    <p>Add a hospital room and configure its bed capacity.</p>
                </div>

                <Link to="/rooms" className="room-back-btn">
                    <FaArrowLeft /> Back to Rooms
                </Link>
            </div>

            <form className="room-create-card" onSubmit={handleSubmit}>
                <div className="room-create-section-title">
                    <span>🏥</span>
                    <div>
                        <h3>Room Information</h3>
                        <p>Enter the basic room details.</p>
                    </div>
                </div>

                {error && <div className="room-create-error">{error}</div>}

                <div className="room-create-grid">
                    <div className="room-create-field">
                        <label>Room Number *</label>
                        <input
                            name="roomNumber"
                            value={formData.roomNumber}
                            onChange={handleChange}
                            placeholder="Example: R-101"
                            maxLength={20}
                            required
                        />
                    </div>

                    <div className="room-create-field">
                        <label>Room Type *</label>
                        <select
                            name="roomType"
                            value={formData.roomType}
                            onChange={handleChange}
                            required
                        >
                            {roomTypes.map(type => (
                                <option key={type} value={type}>
                                    {type.replaceAll('_', ' ')}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="room-create-field">
                        <label>Floor Number *</label>
                        <input
                            type="number"
                            name="floorNumber"
                            value={formData.floorNumber}
                            onChange={handleChange}
                            placeholder="Example: 1"
                            min="0"
                            required
                        />
                    </div>

                    <div className="room-create-field">
                        <label>Bed Capacity *</label>
                        <input
                            type="number"
                            name="capacity"
                            value={formData.capacity}
                            onChange={handleChange}
                            placeholder="Total beds"
                            min="1"
                            required
                        />
                    </div>

                    <div className="room-create-field">
                        <label>Occupied Beds</label>
                        <input
                            type="number"
                            name="occupiedBeds"
                            value={formData.occupiedBeds}
                            onChange={handleChange}
                            min="0"
                            required
                        />
                    </div>

                    <div className="room-create-field">
                        <label>Room Charge (₹ / day) *</label>
                        <input
                            type="number"
                            name="roomCharge"
                            value={formData.roomCharge}
                            onChange={handleChange}
                            placeholder="Example: 1500"
                            min="0"
                            step="0.01"
                            required
                        />
                    </div>

                    <div className="room-create-field">
                        <label>Room Status *</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            required
                        >
                            <option value="ACTIVE">ACTIVE</option>
                            <option value="INACTIVE">INACTIVE</option>
                            <option value="PENDING">PENDING</option>
                            <option value="DELETED">DELETED</option>
                        </select>
                    </div>

                    <div className="room-create-field room-create-full">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter room facilities or additional details..."
                            maxLength={500}
                            rows="4"
                        />
                    </div>
                </div>

                <div className="room-create-footer">
                    <Link to="/rooms" className="room-cancel-btn">
                        Cancel
                    </Link>

                    <button type="submit" disabled={loading}>
                        <FaSave />
                        {loading ? 'Saving...' : 'Save Room'}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default RoomCreate;
