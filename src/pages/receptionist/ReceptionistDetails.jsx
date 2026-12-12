import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import receptionistService from '../../services/receptionistService';
import './ReceptionistDetails.css';

function ReceptionistDetails() {
  const { id } = useParams();

  const [receptionist, setReceptionist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReceptionist = async () => {
      try {
        const data = await receptionistService.getReceptionistById(id);
        setReceptionist(data);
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

  if (loading) {
    return <div className="receptionist-details-page">Loading receptionist details...</div>;
  }

  if (error) {
    return (
      <div className="receptionist-details-page">
        <div className="receptionist-details-error">{error}</div>
        <Link to="/receptionists" className="receptionist-details-btn">
          Back to Receptionists
        </Link>
      </div>
    );
  }

  if (!receptionist) return null;

  const fields = [
    ['Receptionist ID', receptionist.id],
    ['User ID', receptionist.userId],
    ['Receptionist Code', receptionist.receptionistCode],
    ['First Name', receptionist.firstName],
    ['Last Name', receptionist.lastName],
    ['Email Address', receptionist.email],
    ['Phone Number', receptionist.phoneNumber],
    ['Qualification', receptionist.qualification],
    ['Joining Date', receptionist.joiningDate],
    ['Shift', receptionist.shift],
    ['Desk Number', receptionist.deskNumber],
    ['Department', receptionist.departmentName]
  ];

  return (
    <div className="receptionist-details-page receptionist-details-open">
      <div className="receptionist-details-header">
        <div>
          <span className="receptionist-details-tag">👩‍💼 STAFF PROFILE</span>
          <h2>Receptionist Details</h2>
          <p>Complete receptionist information and assignment details.</p>
        </div>

        <div className="receptionist-details-actions">
          <Link to="/receptionists" className="receptionist-details-btn secondary">
            ← Back
          </Link>
          <Link
            to={`/receptionists/${receptionist.id}/edit`}
            className="receptionist-details-btn"
          >
            ✏️ Edit Details
          </Link>
        </div>
      </div>

      <div className="receptionist-profile-card">
        <div className="receptionist-profile-heading">
          <div className="receptionist-avatar">👩‍💼</div>
          <div>
            <h3>
              {receptionist.firstName} {receptionist.lastName}
            </h3>
            <p>{receptionist.receptionistCode}</p>
          </div>
        </div>

        <div className="receptionist-details-grid">
          {fields.map(([label, value]) => (
            <div className="receptionist-detail-item" key={label}>
              <span>{label}</span>
              <strong>{value || 'Not provided'}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ReceptionistDetails;