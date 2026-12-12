
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
    FaBed, FaArrowLeft, FaEdit, FaBuilding,
    FaUsers, FaCheckCircle, FaRupeeSign
} from 'react-icons/fa';

import roomService from '../../services/roomService';
import './RoomDetails.css';

function RoomDetails() {
    const { id } = useParams();

    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadRoom = async () => {
            try {
                setLoading(true);
                const data = await roomService.getRoomById(id);
                setRoom(data);
            } catch (err) {
                setError(err.response?.data?.message || 'Unable to load room details.');
            } finally {
                setLoading(false);
            }
        };

        loadRoom();
    }, [id]);

    if (loading) {
        return <div className="room-details-page"><div className="room-details-message">Loading room details...</div></div>;
    }

    if (error || !room) {
        return (
            <div className="room-details-page">
                <div className="room-details-message room-details-error">
                    {error || 'Room not found.'}
                    <Link to="/rooms">Back to Rooms</Link>
                </div>
            </div>
        );
    }

    const availableBeds = room.availableBeds ??
        (Number(room.capacity || 0) - Number(room.occupiedBeds || 0));

    return (
        <div className="room-details-page">
            <div className="room-details-header">
                <div>
                    <span className="room-details-eyebrow">MEDCORE HMS / ROOM DETAILS</span>
                    <h1><FaBed /> Room {room.roomNumber}</h1>
                    <p>Complete room information and bed availability.</p>
                </div>

                <div className="room-details-actions">
                    <Link to="/rooms" className="room-details-back">
                        <FaArrowLeft /> Back
                    </Link>
                    <Link to={`/rooms/${room.id}/edit`} className="room-details-edit">
                        <FaEdit /> Edit Room
                    </Link>
                </div>
            </div>

            <div className="room-details-card">
                <div className="room-details-card-top">
                    <div className="room-details-icon"><FaBed /></div>
                    <div>
                        <h2>{room.roomNumber}</h2>
                        <span>{room.roomType?.replaceAll('_', ' ')}</span>
                    </div>
                    <span className={`room-details-status ${room.status?.toLowerCase()}`}>
                        {room.status}
                    </span>
                </div>

                <div className="room-details-stats">
                    <div>
                        <FaUsers />
                        <small>Total Capacity</small>
                        <strong>{room.capacity}</strong>
                    </div>
                    <div>
                        <FaBed />
                        <small>Occupied Beds</small>
                        <strong>{room.occupiedBeds}</strong>
                    </div>
                    <div>
                        <FaCheckCircle />
                        <small>Available Beds</small>
                        <strong>{availableBeds}</strong>
                    </div>
                    <div>
                        <FaRupeeSign />
                        <small>Room Charge / Day</small>
                        <strong>₹{Number(room.roomCharge || 0).toLocaleString('en-IN')}</strong>
                    </div>
                </div>

                <div className="room-details-information">
                    <h3>📋 Room Information</h3>
                    <div className="room-details-grid">
                        <div><span>Room Number</span><strong>{room.roomNumber}</strong></div>
                        <div><span>Room Type</span><strong>{room.roomType?.replaceAll('_', ' ')}</strong></div>
                        <div><span>Floor Number</span><strong>{room.floorNumber}</strong></div>
                        <div><span>Capacity</span><strong>{room.capacity} Beds</strong></div>
                        <div><span>Occupied Beds</span><strong>{room.occupiedBeds}</strong></div>
                        <div><span>Available Beds</span><strong>{availableBeds}</strong></div>
                        <div><span>Room Charge</span><strong>₹{Number(room.roomCharge || 0).toLocaleString('en-IN')}</strong></div>
                        <div><span>Status</span><strong>{room.status}</strong></div>
                    </div>

                    <div className="room-details-description">
                        <span>Description</span>
                        <p>{room.description || 'No description provided.'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RoomDetails;
