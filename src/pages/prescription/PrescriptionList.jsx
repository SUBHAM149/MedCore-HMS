
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import prescriptionService from '../../services/prescriptionService';
import './PrescriptionList.css';

function PrescriptionList() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPrescriptions();
  }, []);

  const loadPrescriptions = async () => {
    try {
      setLoading(true);
      const data = await prescriptionService.getAllPrescriptions();
      setPrescriptions(Array.isArray(data) ? data : []);
      setError('');
    } catch (err) {
      setError('Unable to load prescriptions.');
    } finally {
      setLoading(false);
    }
  };

  const filteredPrescriptions = prescriptions.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      String(item.id || '').includes(keyword) ||
      String(item.patientId || '').includes(keyword) ||
      String(item.doctorId || '').includes(keyword) ||
      String(item.diagnosis || '').toLowerCase().includes(keyword) ||
      String(item.status || '').toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="prescription-page page-soft-open">
      <div className="prescription-header">
        <div>
          <span className="prescription-eyebrow">MEDCORE HMS</span>
          <h2>💊 Prescription Management</h2>
          <p>Manage patient prescriptions and treatment instructions.</p>
        </div>

        <Link to="/prescriptions/create" className="prescription-add-btn">
          + Create Prescription
        </Link>
      </div>

      <div className="prescription-stats">
        <div className="prescription-stat-card">
          <span>Total Prescriptions</span>
          <h2>{prescriptions.length}</h2>
        </div>

        <div className="prescription-stat-card">
          <span>Active Prescriptions</span>
          <h2>
            {prescriptions.filter((p) => p.status === 'ACTIVE').length}
          </h2>
        </div>

        <div className="prescription-stat-card">
          <span>Other Status</span>
          <h2>
            {prescriptions.filter((p) => p.status !== 'ACTIVE').length}
          </h2>
        </div>
      </div>

      <div className="prescription-table-card">
        <div className="prescription-table-header">
          <h3>📋 Prescription Records</h3>
          <input
            type="text"
            placeholder="Search prescription..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {error && <div className="prescription-error">{error}</div>}

        {loading ? (
          <p className="prescription-message">Loading prescriptions...</p>
        ) : filteredPrescriptions.length === 0 ? (
          <p className="prescription-message">No prescriptions found.</p>
        ) : (
          <div className="prescription-table-wrapper">
            <table className="prescription-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Patient ID</th>
                  <th>Doctor ID</th>
                  <th>Date</th>
                  <th>Diagnosis</th>
                  <th>Follow-up</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPrescriptions.map((item) => (
                  <tr key={item.id}>
                    <td>#{item.id}</td>
                    <td>{item.patientId}</td>
                    <td>{item.doctorId}</td>
                    <td>{item.prescriptionDate || '-'}</td>
                    <td>{item.diagnosis || '-'}</td>
                    <td>{item.followUpDate || '-'}</td>
                    <td>
                      <span className={`prescription-status ${String(item.status || '').toLowerCase()}`}>
                        {item.status || 'N/A'}
                      </span>
                    </td>
                    <td>
                      <Link
                        to={`/prescriptions/${item.id}`}
                        className="prescription-view-btn"
                      >
                        View
                      </Link>
                      <Link
                        to={`/prescriptions/${item.id}/edit`}
                        className="prescription-edit-btn"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default PrescriptionList;
