
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaBed, FaPlus, FaSearch, FaSyncAlt,
    FaEdit, FaEye, FaBuilding, FaCheckCircle,
    FaUsers, FaFilter
} from 'react-icons/fa';

import roomService from '../../services/roomService';
import './RoomList.css';

function RoomList() {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [roomType, setRoomType] = useState('ALL');
    const [floor, setFloor] = useState('ALL');

    const loadRooms = async () => {
        try {
            setLoading(true);
            setError('');
            const data = await roomService.getAllRooms();
            setRooms(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to load rooms.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRooms();
    }, []);

    const filteredRooms = useMemo(() => {
        return rooms.filter((room) => {
            const matchesSearch =
                room.roomNumber?.toLowerCase().includes(search.toLowerCase()) ||
                room.roomType?.toLowerCase().includes(search.toLowerCase()) ||
                room.description?.toLowerCase().includes(search.toLowerCase());

            const matchesType =
                roomType === 'ALL' || room.roomType === roomType;

            const matchesFloor =
                floor === 'ALL' || String(room.floorNumber) === floor;

            return matchesSearch && matchesType && matchesFloor;
        });
    }, [rooms, search, roomType, floor]);

    const totalBeds = rooms.reduce(
        (sum, room) => sum + (room.capacity || 0), 0
    );

    const occupiedBeds = rooms.reduce(
        (sum, room) => sum + (room.occupiedBeds || 0), 0
    );

    const availableBeds = rooms.reduce(
        (sum, room) => sum + (room.availableBeds ?? (
            (room.capacity || 0) - (room.occupiedBeds || 0)
        )), 0
    );

    const roomTypes = [
        'GENERAL', 'PRIVATE', 'SEMI_PRIVATE',
        'ICU', 'EMERGENCY', 'OPERATION_THEATRE', 'DELUXE'
    ];

    const floors = [...new Set(rooms.map(room => room.floorNumber))]
        .filter(value => value !== null && value !== undefined)
        .sort((a, b) => a - b);

    return (
        <div className="room-page">
            <div className="room-header">
                <div>
                    <span className="room-eyebrow">MEDCORE HMS / MANAGEMENT</span>
                    <h1><FaBed /> Room Management</h1>
                    <p>Manage hospital rooms, bed capacity and availability.</p>
                </div>

                <div className="room-header-actions">
                    <button className="room-refresh-btn" onClick={loadRooms}>
                        <FaSyncAlt /> Refresh
                    </button>
                    <Link to="/rooms/create" className="room-add-btn">
                        <FaPlus /> Add Room
                    </Link>
                </div>
            </div>

            <div className="room-stats">
                <div className="room-stat-card">
                    <span className="room-stat-icon"><FaBuilding /></span>
                    <div><small>Total Rooms</small><h2>{rooms.length}</h2></div>
                </div>
                <div className="room-stat-card">
                    <span className="room-stat-icon"><FaBed /></span>
                    <div><small>Total Beds</small><h2>{totalBeds}</h2></div>
                </div>
                <div className="room-stat-card">
                    <span className="room-stat-icon"><FaUsers /></span>
                    <div><small>Occupied Beds</small><h2>{occupiedBeds}</h2></div>
                </div>
                <div className="room-stat-card">
                    <span className="room-stat-icon"><FaCheckCircle /></span>
                    <div><small>Available Beds</small><h2>{availableBeds}</h2></div>
                </div>
            </div>

            <div className="room-toolbar">
                <div className="room-search">
                    <FaSearch />
                    <input
                        type="text"
                        placeholder="Search room number, type or description..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="room-filter">
                    <FaFilter />
                    <select value={roomType} onChange={e => setRoomType(e.target.value)}>
                        <option value="ALL">All Room Types</option>
                        {roomTypes.map(type => (
                            <option key={type} value={type}>{type.replaceAll('_', ' ')}</option>
                        ))}
                    </select>
                </div>

                <div className="room-filter">
                    <FaBuilding />
                    <select value={floor} onChange={e => setFloor(e.target.value)}>
                        <option value="ALL">All Floors</option>
                        {floors.map(value => (
                            <option key={value} value={value}>Floor {value}</option>
                        ))}
                    </select>
                </div>
            </div>

            {error && <div className="room-error">{error}</div>}

            {loading ? (
                <div className="room-loading">Loading rooms...</div>
            ) : filteredRooms.length === 0 ? (
                <div className="room-empty">
                    <FaBed />
                    <h3>No Rooms Found</h3>
                    <p>Add a room or change your search filters.</p>
                    <Link to="/rooms/create" className="room-add-btn">
                        <FaPlus /> Add First Room
                    </Link>
                </div>
            ) : (
                <div className="room-table-wrapper">
                    <table className="room-table">
                        <thead>
                            <tr>
                                <th>Room</th>
                                <th>Type</th>
                                <th>Floor</th>
                                <th>Capacity</th>
                                <th>Occupied</th>
                                <th>Available</th>
                                <th>Charge / Day</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRooms.map(room => (
                                <tr key={room.id}>
                                    <td>
                                        <strong className="room-number">
                                            <FaBed /> {room.roomNumber}
                                        </strong>
                                    </td>
                                    <td>{room.roomType?.replaceAll('_', ' ')}</td>
                                    <td>{room.floorNumber}</td>
                                    <td>{room.capacity}</td>
                                    <td>{room.occupiedBeds}</td>
                                    <td>
                                        <span className="room-available-count">
                                            {room.availableBeds ?? (
                                                room.capacity - room.occupiedBeds
                                            )}
                                        </span>
                                    </td>
                                    <td>₹{Number(room.roomCharge || 0).toLocaleString('en-IN')}</td>
                                    <td>
                                        <span className={`room-status ${room.status?.toLowerCase()}`}>
                                            {room.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="room-actions">
                                            <Link to={`/rooms/${room.id}`} title="View">
                                                <FaEye />
                                            </Link>
                                            <Link to={`/rooms/${room.id}/edit`} title="Edit">
                                                <FaEdit />
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="room-result-count">
                Showing {filteredRooms.length} of {rooms.length} rooms
            </div>
        </div>
    );
}

export default RoomList;
