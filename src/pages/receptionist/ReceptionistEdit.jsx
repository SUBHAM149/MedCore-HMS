import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import receptionistService from '../../services/receptionistService';
import './ReceptionistEdit.css';

const initialForm = {
  userId: '',
  receptionistCode: '',
  qualification: '',
  joiningDate: '',
  shift: 'MORNING',
  deskNumber: '',
  departmentName: ''
};

function ReceptionistEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchReceptionist = async () => {
      try {
        const data = await receptionistService.getReceptionistById(id);

        setFormData({
          userId: data.userId ?? '',
          receptionistCode: data.receptionistCode ?? '',
          qualification: data.qualification ?? '',
          joiningDate: data.joiningDate ?? '',
          shift: data.shift ?? 'MORNING',
          deskNumber: data.deskNumber ?? '',
          departmentName: data.departmentName ?? ''
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          err.response?.data?.error ||
          'Unable to load receptionist details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReceptionist();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const payload = {
        ...formData,
        userId: Number(formData.userId)
      };

      await receptionistService.updateReceptionist(id, payload);

      setSuccess('Receptionist details updated successfully!');
      setTimeout(() => navigate(`/receptionists/${id}`), 1000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Failed to update receptionist. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="receptionist-edit-page">
        Loading receptionist details...
      </div>
    );
  }

  return (
    <div className="receptionist-edit-page receptionist-edit-open">
      <div className="receptionist-edit-header">
        <div>
          <span className="receptionist-edit-tag">👩‍💼 STAFF MANAGEMENT</span>
          <h2>Edit Receptionist</h2>
          <p>Update receptionist profile and duty information.</p>
        </div>

        <Link to={`/receptionists/${id}`} className="receptionist-edit-back">
          ← Back to Details
        </Link>
      </div>

      <form className="receptionist-edit-card" onSubmit={handleSubmit}>
        {error && <div className="receptionist-edit-alert error">{error}</div>}
        {success && <div className="receptionist-edit-alert success">{success}</div>}

        <div className="receptionist-edit-section-title">
          <span>👤</span>
          <h3>Personal & Account Information</h3>
        </div>

        <div className="receptionist-edit-grid">
          <div className="receptionist-edit-field">
            <label>User ID *</label>
            <input
              type="number"
              name="userId"
              value={formData.userId}
              onChange={handleChange}
              required
              min="1"
            />
          </div>

          <div className="receptionist-edit-field">
            <label>Receptionist Code *</label>
            <input
              type="text"
              name="receptionistCode"
              value={formData.receptionistCode}
              onChange={handleChange}
              required
            />
          </div>

          <div className="receptionist-edit-field">
            <label>Qualification</label>
            <input
              type="text"
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              placeholder="e.g. BBA, B.Com"
            />
          </div>

          <div className="receptionist-edit-field">
            <label>Joining Date</label>
            <input
              type="date"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
            />
          </div>

          <div className="receptionist-edit-field">
            <label>Shift *</label>
            <select
              name="shift"
              value={formData.shift}
              onChange={handleChange}
              required
            >
              <option value="MORNING">Morning</option>
              <option value="EVENING">Evening</option>
              <option value="NIGHT">Night</option>
              <option value="ROTATIONAL">Rotational</option>
            </select>
          </div>

          <div className="receptionist-edit-field">
            <label>Desk Number</label>
            <input
              type="text"
              name="deskNumber"
              value={formData.deskNumber}
              onChange={handleChange}
              placeholder="e.g. D-101"
            />
          </div>

          <div className="receptionist-edit-field full-width">
            <label>Department Name</label>
            <input
              type="text"
              name="departmentName"
              value={formData.departmentName}
              onChange={handleChange}
              placeholder="e.g. Front Office"
            />
          </div>
        </div>

        <div className="receptionist-edit-actions">
          <Link to={`/receptionists/${id}`} className="receptionist-edit-cancel">
            Cancel
          </Link>

          <button type="submit" disabled={saving}>
            {saving ? 'Updating...' : '💾 Update Receptionist'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ReceptionistEdit;