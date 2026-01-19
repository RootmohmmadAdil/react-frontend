import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getNGOReports, updateReportStatus, getCurrentLocation } from '../services/api';
import './AdminPanel.css';

function AdminPanel() {
  const [reports, setReports] = useState([]);
  const [allReports, setAllReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentFilter, setCurrentFilter] = useState('all');
  const [adminLocation, setAdminLocation] = useState({ latitude: '', longitude: '', display: 'Fetching...' });
  const [radius, setRadius] = useState(10);
  const [selectedReport, setSelectedReport] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    fetchAdminLocation();
    loadReports();
  }, []);

  const fetchAdminLocation = async () => {
    try {
      const loc = await getCurrentLocation();
      setAdminLocation({
        latitude: loc.latitude,
        longitude: loc.longitude,
        display: `Your location: ${loc.latitude.toFixed(4)}, ${loc.longitude.toFixed(4)}`,
      });
    } catch (error) {
      console.error('Error getting location:', error);
      setAdminLocation({
        ...adminLocation,
        display: 'Location unavailable. Please try again.',
      });
    }
  };

  const loadReports = async () => {
    try {
      setLoading(true);
      const data = await getNGOReports();
      setAllReports(data);
      setReports(data);
    } catch (error) {
      console.error('Error loading reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const EARTH_RADIUS_KM = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return EARTH_RADIUS_KM * c;
  };

  const filterReportsByDistance = () => {
    if (!adminLocation.latitude || !adminLocation.longitude) {
      return allReports;
    }

    const adminLat = parseFloat(adminLocation.latitude);
    const adminLon = parseFloat(adminLocation.longitude);

    const filtered = allReports
      .map(report => ({
        ...report,
        distance: calculateDistance(adminLat, adminLon, report.latitude, report.longitude),
      }))
      .filter(report => {
        const isWithinRadius = report.distance <= radius;
        const matchesStatus = currentFilter === 'all' || report.status === currentFilter;
        return isWithinRadius && matchesStatus;
      })
      .sort((a, b) => a.distance - b.distance);

    return filtered;
  };

  useEffect(() => {
    const filtered = filterReportsByDistance();
    setReports(filtered);
  }, [currentFilter, radius, adminLocation, allReports]);

  const handleFilterChange = (filter) => {
    setCurrentFilter(filter);
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    if (!selectedReport || !newStatus) return;

    try {
      setLoading(true);
      await updateReportStatus(selectedReport.id, newStatus);
      setShowModal(false);
      setSelectedReport(null);
      setNewStatus('');
      loadReports();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const openStatusModal = (report) => {
    setSelectedReport(report);
    setNewStatus(report.status);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedReport(null);
    setNewStatus('');
  };

  const openImageInNewTab = (imageUrl) => {
    window.open(imageUrl, '_blank');
  };

  const getStatusClass = (status) => {
    return `status-badge status-${status.toLowerCase().replace(' ', '-')}`;
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <div className="logo">
          <h1>PashuSewa - NGO Admin Panel</h1>
        </div>
        <Link to="/" className="back-link">← Back to Reports</Link>
      </header>

      <div className="admin-content">
        <div className="control-panel">
          <div className="location-section">
            <h3>Your Location</h3>
            <p className="location-display">{adminLocation.display}</p>
            <button onClick={fetchAdminLocation} className="btn small-btn">
              Update Location
            </button>
          </div>

          <div className="radius-section">
            <label htmlFor="radius">Search Radius: {radius} km</label>
            <input
              type="range"
              id="radius"
              min="5"
              max="100"
              value={radius}
              onChange={(e) => setRadius(parseInt(e.target.value))}
            />
          </div>

          <div className="filter-section">
            <h3>Filter by Status</h3>
            <div className="filter-buttons">
              <button
                className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
                onClick={() => handleFilterChange('all')}
              >
                All
              </button>
              <button
                className={`filter-btn ${currentFilter === 'Pending' ? 'active' : ''}`}
                onClick={() => handleFilterChange('Pending')}
              >
                Pending
              </button>
              <button
                className={`filter-btn ${currentFilter === 'In Progress' ? 'active' : ''}`}
                onClick={() => handleFilterChange('In Progress')}
              >
                In Progress
              </button>
              <button
                className={`filter-btn ${currentFilter === 'Resolved' ? 'active' : ''}`}
                onClick={() => handleFilterChange('Resolved')}
              >
                Resolved
              </button>
            </div>
          </div>
        </div>

        <div className="reports-table-container">
          <h2>Nearby Reports ({reports.length})</h2>
          {loading ? (
            <div className="loading">Loading reports...</div>
          ) : reports.length === 0 ? (
            <p className="no-reports">No reports found within {radius} km of your location.</p>
          ) : (
            <table className="reports-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Location</th>
                  <th>Distance</th>
                  <th>Notes</th>
                  <th>Reported At</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id}>
                    <td>{report.id}</td>
                    <td>
                      <img
                        src={report.image}
                        alt="Injured Animal"
                        className="report-image"
                        onClick={() => openImageInNewTab(report.image)}
                      />
                    </td>
                    <td>
                      <a
                        href={`https://maps.google.com/?q=${report.latitude},${report.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {report.latitude.toFixed(6)}, {report.longitude.toFixed(6)}
                      </a>
                    </td>
                    <td>{report.distance ? `${report.distance.toFixed(2)} km` : 'N/A'}</td>
                    <td>{report.note || 'No notes provided'}</td>
                    <td>{new Date(report.created_at).toLocaleString()}</td>
                    <td>
                      <span className={getStatusClass(report.status)}>{report.status}</span>
                    </td>
                    <td>
                      <button
                        className="action-btn"
                        onClick={() => openStatusModal(report)}
                      >
                        Update Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <span className="close-modal" onClick={closeModal}>&times;</span>
            <h2>Update Report Status</h2>
            <form onSubmit={handleStatusUpdate}>
              <div className="form-group">
                <label htmlFor="status">Status:</label>
                <select
                  id="status"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  required
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={closeModal} className="btn secondary-btn">
                  Cancel
                </button>
                <button type="submit" className="btn primary-btn" disabled={loading}>
                  {loading ? 'Updating...' : 'Update Status'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>&copy; 2025 PashuSewa NGO Admin Panel</p>
      </footer>
    </div>
  );
}

export default AdminPanel;
