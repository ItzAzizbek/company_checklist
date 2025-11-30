import React from 'react';
import { Briefcase } from 'lucide-react';
import CompanyItem from './CompanyItem';
import './CompanyList.css';

const CompanyList = ({ companies, onUpdateStatus }) => {
  if (companies.length === 0) {
    return (
      <div className="empty-state fade-in">
        <div className="empty-icon">📋</div>
        <h3 className="empty-title">No Companies Yet</h3>
        <p className="empty-text">Add your first company to get started tracking applications</p>
      </div>
    );
  }

  return (
    <div className="company-list">
      <div className="list-header">
        <h2 className="list-title">
          <Briefcase size={24} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
          Applications
        </h2>
        <span className="company-count">
          {companies.length} {companies.length === 1 ? 'company' : 'companies'}
        </span>
      </div>
      <div className="companies-container">
        {companies.map((company, index) => (
          <CompanyItem
            key={company.id}
            company={company}
            onUpdateStatus={onUpdateStatus}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default CompanyList;
