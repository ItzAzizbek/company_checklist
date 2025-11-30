import React from 'react';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import './CompanyItem.css';

const STATUSES = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  DENIED: 'denied',
  WAITLISTED: 'waitlisted'
};

const CompanyItem = ({ company, onUpdateStatus, index }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case STATUSES.ACCEPTED:
        return <CheckCircle size={14} />;
      case STATUSES.DENIED:
        return <XCircle size={14} />;
      case STATUSES.WAITLISTED:
        return <Clock size={14} />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case STATUSES.ACCEPTED:
        return 'Accepted';
      case STATUSES.DENIED:
        return 'Denied';
      case STATUSES.WAITLISTED:
        return 'Waitlisted';
      default:
        return 'Pending';
    }
  };

  return (
    <div 
      className="company-item"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="company-header">
        <h3 className="company-name">{company.name}</h3>
        <span className={`status-badge ${company.status}`}>
          {getStatusIcon(company.status)}
          {getStatusLabel(company.status)}
        </span>
      </div>
      
      <div className="status-actions">
        <button
          className={`status-button accepted ${company.status === STATUSES.ACCEPTED ? 'active' : ''}`}
          onClick={() => onUpdateStatus(company.id, STATUSES.ACCEPTED)}
          disabled={company.status === STATUSES.ACCEPTED}
        >
          <CheckCircle size={16} />
          Accept
        </button>
        <button
          className={`status-button denied ${company.status === STATUSES.DENIED ? 'active' : ''}`}
          onClick={() => onUpdateStatus(company.id, STATUSES.DENIED)}
          disabled={company.status === STATUSES.DENIED}
        >
          <XCircle size={16} />
          Deny
        </button>
        <button
          className={`status-button waitlisted ${company.status === STATUSES.WAITLISTED ? 'active' : ''}`}
          onClick={() => onUpdateStatus(company.id, STATUSES.WAITLISTED)}
          disabled={company.status === STATUSES.WAITLISTED}
        >
          <Clock size={16} />
          Waitlist
        </button>
      </div>
    </div>
  );
};

export default CompanyItem;
