
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import receptionistService from '../../services/receptionistService';
import './ReceptionistList.css';

function ReceptionistList() {
  const [receptionists, setReceptionists] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReceptionists();
  }, []);

  const loadReceptionists = async () => {
    try {
      setLoading(true);
      const data = await receptionistService.getAllReceptionists();
      setReceptionists(Array.isArray(data) ? data : []);
      setError('');
    } catch (err) {
      setError('Unable to load receptionist records.');
    } finally {
      setLoading(false);
    }
  };

  const filteredReceptionists = receptionists.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      String(item.id || '').includes(keyword) ||
      String(item.userId || '').includes(keyword) ||
      String(item.receptionistCode || '').toLowerCase().includes(keyword) ||
      String(item.firstName || '').toLowerCase().includes(keyword) ||
      String(item.lastName || '').toLowerCase().includes(keyword) ||
      String(item.email || '').toLowerCase().includes(keyword) ||
      String(item.phoneNumber || '').toLowerCase().includes(keyword) ||
      String(item.departmentName || '').toLowerCase().includes(keyword) ||
      String(item.shift || '').toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="receptionist-page receptionist-soft-open">

      <div className="receptionist-header">
        <div>
          <span className="receptionist-eyebrow">MEDCORE HMS</span>
          <h2>👩‍💼 Receptionist Management</h2>
          <p>Manage hospital reception staff and their work information.</p>
        </div>

        <Link to="/receptionists/create" className="receptionist-add-btn">
          + Add Receptionist
        </Link>
      </div>

      <div className="receptionist-stats">

        <div className="receptionist-stat-card">
          <span>Total Receptionists</span>
          <h2>{receptionists.length}</h2>
        </div>

        <div className="receptionist-stat-card">
          <span>Morning Shift</span>
          <h2>
            {receptionists.filter(
              (r) => String(r.shift || '').toLowerCase() === 'morning'
            ).length}
          </h2>
        </div>

        <div className="receptionist-stat-card">
          <span>Evening Shift</span>
          <h2>
            {receptionists.filter(
              (r) => String(r.shift || '').toLowerCase() === 'evening'
            ).length}
          </h2>
        </div>

      </div>

      <div className="receptionist-table-card">

        <div className="receptionist-table-header">
          <div>
            <h3>📋 Receptionist Records</h3>
            <p>View and manage registered receptionists.</p>
          </div>

          <input
            type="text"
            placeholder="Search receptionist..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {error && (
          <div className="receptionist-error">{error}</div>
        )}

        {loading ? (
          <p className="receptionist-message">Loading receptionists...</p>
        ) : filteredReceptionists.length === 0 ? (
          <p className="receptionist-message">No receptionists found.</p>
        ) : (
          <div className="receptionist-table-wrapper">
            <table className="receptionist-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Code</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Shift</th>
                  <th>Desk</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredReceptionists.map((item) => (
                  <tr key={item.id}>
                    <td>#{item.id}</td>
                    <td>{item.receptionistCode || '-'}</td>
                    <td>
                      {item.firstName || ''} {item.lastName || ''}
                    </td>
                    <td>{item.email || '-'}</td>
                    <td>{item.phoneNumber || '-'}</td>
                    <td>{item.departmentName || '-'}</td>
                    <td>
                      <span className="receptionist-shift">
                        {item.shift || '-'}
                      </span>
                    </td>
                    <td>{item.deskNumber || '-'}</td>
                    <td>
                      <div className="receptionist-actions">
                        <Link
                          to={`/receptionists/${item.id}`}
                          className="receptionist-view-btn"
                        >
                          View
                        </Link>

                        <Link
                          to={`/receptionists/${item.id}/edit`}
                          className="receptionist-edit-btn"
                        >
                          Edit
                        </Link>
                      </div>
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

export default ReceptionistList;
