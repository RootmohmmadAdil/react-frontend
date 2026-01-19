import API_URL from '../config/api';

/**
 * Submit a new animal report
 */
export const submitReport = async (reportData) => {
  const response = await fetch(`${API_URL}/api/report`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(reportData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to submit report');
  }

  return await response.json();
};

/**
 * Get all reports
 */
export const getReports = async () => {
  const response = await fetch(`${API_URL}/api/reports`);

  if (!response.ok) {
    throw new Error('Failed to fetch reports');
  }

  return await response.json();
};

/**
 * Get NGO reports
 */
export const getNGOReports = async () => {
  const response = await fetch(`${API_URL}/api/ngo/reports`);

  if (!response.ok) {
    throw new Error('Failed to fetch NGO reports');
  }

  return await response.json();
};

/**
 * Update report status
 */
export const updateReportStatus = async (reportId, status) => {
  const response = await fetch(`${API_URL}/api/ngo/report/${reportId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to update report status');
  }

  return await response.json();
};

/**
 * Convert image file to base64
 */
export const convertImageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

/**
 * Get user's current location
 */
export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      },
      { enableHighAccuracy: true }
    );
  });
};
