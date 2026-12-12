
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import roomService from '../../services/roomService';
import './RoomEdit.css';

const roomTypes = [
  'GENERAL',
  'PRIVATE',
  'SEMI_PRIVATE',
  'ICU',
  'EMERGENCY',
  'OPERATION_THEATRE',
  'DELUXE'
];

const statuses = ['ACTIVE', 'INACTIVE', 'PENDING', 'DELETED'];

function RoomEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    roomNumber: '',
    roomType: 'GENERAL',
    floorNumber: '',
    capacity: '',
    occupiedBeds: 0,
    roomCharge: '',
    status: 'ACTIVE',
    description: ''
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [occupancySaving, setOccupancySaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadRoom();
  }, [id]);

  const loadRoom = async () => {
    try {
      setLoading(true);
      const room = await roomService.getRoomById(id);

      setForm({
        roomNumber: room.roomNumber || '',
        roomType: room.roomType || 'GENERAL',
        floorNumber: room.floorNumber ?? '',
        capacity: room.capacity ?? '',
        occupiedBeds: room.occupiedBeds ?? 0,
        roomCharge: room.roomCharge ?? '',
        status: room.status || 'ACTIVE',
        description: room.description || ''
      });
    } catch (err) {
      setError('Unable to load room details.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const capacity = Number(form.capacity);
    const occupiedBeds = Number(form.occupiedBeds);

    if (capacity <= 0 || occupiedBeds < 0 || occupiedBeds > capacity) {
      setError('Please enter valid capacity and occupied beds.');
      return;
    }

    try {
      setSaving(true);

      await roomService.updateRoom(id, {
        ...form,
        floorNumber: Number(form.floorNumber),
        capacity,
        occupiedBeds,
        roomCharge: Number(form.roomCharge)
      });

      navigate(`/rooms/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update room.');
    } finally {
      setSaving(false);
    }
  };

  const handleOccupancyUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const occupiedBeds = Number(form.occupiedBeds);

    if (
      !Number.isInteger(occupiedBeds) ||
      occupiedBeds < 0 ||
      occupiedBeds > Number(form.capacity)
    ) {
      setError('Occupied beds must be between 0 and room capacity.');
      return;
    }

    try {
      setOccupancySaving(true);

      const updatedRoom = await roomService.updateOccupiedBeds(
        id,
        occupiedBeds
      );

      setForm((prev) => ({
        ...prev,
        occupiedBeds: updatedRoom.occupiedBeds ?? occupiedBeds
      }));

      setSuccess('Occupied beds updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update occupied beds.');
    } finally {
      setOccupancySaving(false);
    }
  };

  if (loading) {
    return <div className="room-edit-page">Loading room details...</div>;
  }

  return (
    <div className="room-edit-page">
      <div className="room-edit-header">
        <div>
          <span className="room-edit-eyebrow">ROOM MANAGEMENT</span>
          <h2>✏️ Edit Room</h2>
          <p>Update room information and bed occupancy.</p>
        </div>

        <Link to={`/rooms/${id}`} className="room-edit-back">
          ← Back to Details
        </Link>
      </div>

      {error && <div className="room-edit-alert error">{error}</div>}
      {success && <div className="room-edit-alert success">{success}</div>}

      <form className="room-edit-card" onSubmit={handleSubmit}>
        <h3>🏥 Room Information</h3>

        <div className="room-edit-grid">
          <div className="room-edit-field">
            <label>Room Number</label>
            <input
              name="roomNumber"
              value={form.roomNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="room-edit-field">
            <label>Room Type</label>
            <select name="roomType" value={form.roomType} onChange={handleChange}>
              {roomTypes.map((type) => (
                <option key={type} value={type}>{type.replaceAll('_', ' ')}</option>
              ))}
            </select>
          </div>

          <div className="room-edit-field">
            <label>Floor Number</label>
            <input
              type="number"
              name="floorNumber"
              min="0"
              value={form.floorNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="room-edit-field">
            <label>Total Capacity</label>
            <input
              type="number"
              name="capacity"
              min="1"
              value={form.capacity}
              onChange={handleChange}
              required
            />
          </div>

          <div className="room-edit-field">
            <label>Room Charge</label>
            <input
              type="number"
              name="roomCharge"
              min="0"
              step="0.01"
              value={form.roomCharge}
              onChange={handleChange}
              required
            />
          </div>

          <div className="room-edit-field">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="room-edit-field">
          <label>Description</label>
          <textarea
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="room-edit-save" disabled={saving}>
          {saving ? 'Updating...' : '💾 Save Room Changes'}
        </button>
      </form>

      <form className="room-edit-card occupancy-card" onSubmit={handleOccupancyUpdate}>
        <h3>🛏️ Update Occupied Beds</h3>
        <p>Current capacity: {form.capacity} beds</p>

        <div className="room-edit-field">
          <label>Occupied Beds</label>
          <input
            type="number"
            min="0"
            max={form.capacity}
            value={form.occupiedBeds}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, occupiedBeds: e.target.value }));
              setError('');
              setSuccess('');
            }}
            required
          />
        </div>

        <button
          type="submit"
          className="room-edit-save occupancy-save"
          disabled={occupancySaving}
        >
          {occupancySaving ? 'Updating...' : 'Update Occupancy'}
        </button>
      </form>
    </div>
  );
}

export default RoomEdit;
