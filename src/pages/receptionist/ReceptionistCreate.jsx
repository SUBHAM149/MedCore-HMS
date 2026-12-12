
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import receptionistService from '../../services/receptionistService';
import './ReceptionistCreate.css';

function ReceptionistCreate() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userId: '',
    receptionistCode: '',
    qualification: '',
    joiningDate: '',
    shift: 'MORNING',
    deskNumber: '',
    departmentName: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError('');

      const payload = {
        ...formData,
        userId: Number(formData.userId)
      };

      await receptionistService.createReceptionist(payload);

      alert('Receptionist registered successfully!');
      navigate('/receptionists');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Unable to register receptionist. Check the User ID and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="receptionist-create-page receptionist-create-open">
      <div className="receptionist-create-header">
        <div>
          <span>MEDCORE HMS</span>
          <h2>👩‍💼 Register Receptionist</h2>
          <p>Add a receptionist to the hospital staff.</p>
        </div>

        <Link to="/receptionists" className="receptionist-create-back">
          ← Back to List
        </Link>
      </div>

      <form className="receptionist-create-card" onSubmit={handleSubmit}>
        <h3>Receptionist Information</h3>
        <p className="receptionist-create-subtitle">
          Enter the user and professional details below.
        </p>

        {error && <div className="receptionist-create-error">{error}</div>}

        <div className="receptionist-create-grid">
          <div className="receptionist-create-field">
            <label>User ID *</label>
            <input
              type="number"
              name="userId"
              value={formData.userId}
              onChange={handleChange}
              placeholder="Enter existing User ID"
              min="1"
              required
            />
          </div>

          <div className="receptionist-create-field">
            <label>Receptionist Code *</label>
            <input
              type="text"
              name="receptionistCode"
              value={formData.receptionistCode}
              onChange={handleChange}
              placeholder="e.g. REC-1001"
              required
            />
          </div>

          <div className="receptionist-create-field">
            <label>Qualification</label>
            <input
              type="text"
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              placeholder="e.g. BBA, Graduate"
            />
          </div>

          <div className="receptionist-create-field">
            <label>Joining Date</label>
            <input
              type="date"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
            />
          </div>

          <div className="receptionist-create-field">
            <label>Shift</label>
            <select
              name="shift"
              value={formData.shift}
              onChange={handleChange}
            >
              <option value="MORNING">Morning</option>
              <option value="EVENING">Evening</option>
              <option value="NIGHT">Night</option>
              <option value="ROTATIONAL">Rotational</option>
            </select>
          </div>

          <div className="receptionist-create-field">
            <label>Desk Number</label>
            <input
              type="text"
              name="deskNumber"
              value={formData.deskNumber}
              onChange={handleChange}
              placeholder="e.g. D-01"
            />
          </div>

          <div className="receptionist-create-field full-width">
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

        <div className="receptionist-create-actions">
          <Link to="/receptionists" className="receptionist-create-cancel">
            Cancel
          </Link>

          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register Receptionist'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ReceptionistCreate;
