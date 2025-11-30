import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import './CompanyForm.css';

const CompanyForm = ({ onAddCompany }) => {
  const [companyName, setCompanyName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (companyName.trim()) {
      onAddCompany(companyName.trim());
      setCompanyName('');
    }
  };

  return (
    <div className="company-form fade-in">
      <form onSubmit={handleSubmit} className="form-container">
        <div className="input-group">
          <input
            type="text"
            className="company-input"
            placeholder="Enter company name..."
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            autoFocus
          />
          <button
            type="submit"
            className="add-button"
            disabled={!companyName.trim()}
          >
            <Plus size={20} />
            <span>Add</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyForm;
