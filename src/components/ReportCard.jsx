import React from 'react';
import './ReportCard.css';

function ReportCard({ report }) {
  const getStatusClass = (status) => {
    return `status-badge status-${status.toLowerCase().replace(' ', '-')}`;
  };

  const formattedDate = new Date(report.created_at).toLocaleString();

  return (
    <div className="report-card">
      <div className="report-card-image">
        <img src={report.image} alt="Injured Animal" />
      </div>
      <div className="report-card-content">
        <span className={getStatusClass(report.status)}>{report.status}</span>
        <div className="report-card-location">
          <strong>Location:</strong> {report.latitude.toFixed(6)}, {report.longitude.toFixed(6)}
        </div>
        {report.note && <div className="report-card-note">{report.note}</div>}
        <div className="report-card-time">{formattedDate}</div>
      </div>
    </div>
  );
}

export default ReportCard;
