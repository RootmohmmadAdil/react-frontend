import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useDropzone } from 'react-dropzone';
import imageCompression from 'browser-image-compression';
import { submitReport, getReports, getCurrentLocation, convertImageToBase64 } from '../services/api';
import { detectAnimalInImage } from '../utils/animalDetection';
import ReportCard from '../components/ReportCard';
import './UserReport.css';

function UserReport() {
  const [showForm, setShowForm] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [location, setLocation] = useState({ latitude: '', longitude: '', display: 'Fetching your location...' });
  const [note, setNote] = useState('');
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadReports();
    fetchLocation();
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      const data = await getReports();
      setReports(data.slice(0, 6)); // Show only 6 most recent
    } catch (error) {
      console.error('Error loading reports:', error);
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const fetchLocation = async () => {
    try {
      const loc = await getCurrentLocation();
      setLocation({
        latitude: loc.latitude,
        longitude: loc.longitude,
        display: `${loc.latitude.toFixed(6)}, ${loc.longitude.toFixed(6)}`,
      });
    } catch (error) {
      console.error('Error getting location:', error);
      toast.error('Location unavailable. Please try again.');
      setLocation({
        ...location,
        display: 'Location unavailable. Please try again.',
      });
    }
  };
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    try {
      const compressed = await imageCompression(file, { maxSizeMB: 1, maxWidthOrHeight: 1280, useWebWorker: true });
      setImageFile(compressed);
      const reader = new FileReader();
      reader.onload = async (e) => {
        setImagePreview(e.target.result);
        try {
          setNote('Analyzing image for animal detection...');
          const detectedAnimal = await detectAnimalInImage(e.target.result);
          setNote(detectedAnimal ? `Injured ${detectedAnimal}` : 'Injured animal');
        } catch (err) {
          console.error('Animal detection failed:', err);
          setNote('Injured animal');
        }
      };
      reader.readAsDataURL(compressed);
      toast.success('Image ready');
    } catch (err) {
      console.error('Image processing failed', err);
      toast.error('Image processing failed');
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'image/*': [] } });

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!imageFile) { toast.error('Please upload an image'); return; }
    if (!location.latitude || !location.longitude) { toast.error('Please refresh your location'); return; }

    try {
      setSubmitting(true);
      const base64Image = await convertImageToBase64(imageFile);

      const reportData = {
        image: base64Image,
        latitude: parseFloat(location.latitude),
        longitude: parseFloat(location.longitude),
        note: note,
        created_at: new Date().toISOString(),
      };

      await submitReport(reportData);
      toast.success('Report submitted');

      setShowForm(false);
      setShowConfirmation(true);
      resetForm();
      loadReports();
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error('Failed to submit report');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setImagePreview(null);
    setImageFile(null);
    setNote('');
    setLocation({ ...location, latitude: '', longitude: '', display: '' });
  };

  const handleReportClick = () => {
    setShowForm(true);
    fetchLocation();
  };

  const handleCancel = () => {
    setShowForm(false);
    resetForm();
  };

  const handleNewReport = () => {
    setShowConfirmation(false);
    resetForm();
  };

  return (
    <div className="user-report-container">
      <header className="header">
        <div className="logo">
          <h1>PashuSewa</h1>
        </div>
        <p>Help injured animals by reporting them to nearby rescue services</p>
        <Link to="/admin" className="admin-link">NGO Panel</Link>
      </header>

      <main className="main-content">
        {!showForm && !showConfirmation && (
          <section className="report-section">
            <button onClick={handleReportClick} className="btn primary-btn">
              Report Injured Animal
            </button>
          </section>
        )}

        {showForm && (
          <section className="form-section glass">
            <h2>Report Details</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="imageUpload">Upload or Take Photo:</label>
                <div className="image-upload-container" {...getRootProps()} style={{ border:'2px dashed #e0e0e0', padding:16, borderRadius:12, textAlign:'center' }}>
                  <input id="imageUpload" {...getInputProps()} />
                  {isDragActive ? (
                    <p>Drop the image here ...</p>
                  ) : (
                    <p>Drag & drop an image here, or click to select</p>
                  )}
                  {imagePreview && (
                    <div className="image-preview" style={{ marginTop:12 }}>
                      <img src={imagePreview} alt="Preview" />
                    </div>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>Location:</label>
                <div className="location-container">
                  <input
                    type="text"
                    value={location.display}
                    readOnly
                    placeholder="Fetching your location..."
                  />
                  <button type="button" onClick={fetchLocation} className="btn small-btn">
                    Refresh
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="note">Additional Notes (Optional):</label>
                <textarea
                  id="note"
                  rows="3"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Describe the animal's condition, exact location details, etc."
                />
              </div>

              <div className="form-actions">
                <button type="button" onClick={handleCancel} className="btn secondary-btn">
                  Cancel
                </button>
                <button type="submit" className="btn primary-btn" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Report'}
                </button>
              </div>
            </form>
          </section>
        )}

        {showConfirmation && (
          <section className="confirmation glass">
            <div className="success-icon">✓</div>
            <h2>Report Submitted Successfully!</h2>
            <p>Thank you for helping an animal in need. Local rescue teams have been notified.</p>
            <button onClick={handleNewReport} className="btn primary-btn">
              Report Another Animal
            </button>
          </section>
        )}

        <section className="past-reports glass">
          <h2>Recent Reports</h2>
          <div className="reports-container">
            {loading && (
              <>
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="report-card skeleton" style={{ height: 300, borderRadius:12 }} />
                ))}
              </>
            )}
            {!loading && reports.length === 0 && <p>No reports found.</p>}
            {!loading && reports.length > 0 && reports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2025 PashuSewa | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
      </footer>
    </div>
  );
}

export default UserReport;
