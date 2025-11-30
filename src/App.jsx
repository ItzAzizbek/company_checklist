import React, { useState, useEffect } from 'react';
import { Briefcase } from 'lucide-react';
import CompanyForm from './components/CompanyForm';
import CompanyList from './components/CompanyList';
import './App.css';

const STORAGE_KEY = 'company-checklist-data';

function App() {
  const [companies, setCompanies] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setCompanies(parsed);
      } catch (error) {
        console.error('Failed to parse saved data:', error);
      }
    }
  }, []);

  // Save to localStorage whenever companies change
  useEffect(() => {
    if (companies.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(companies));
    }
  }, [companies]);

  const handleAddCompany = (name) => {
    const newCompany = {
      id: Date.now().toString(),
      name: name,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setCompanies([newCompany, ...companies]);
  };

  const handleUpdateStatus = (id, status) => {
    setCompanies(companies.map(company =>
      company.id === id
        ? { ...company, status, updatedAt: new Date().toISOString() }
        : company
    ));
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <Briefcase size={32} />
            Company Checklist
          </h1>
          <p className="app-subtitle">Track your job applications with style</p>
        </div>
      </header>

      <main className="app-container">
        <div className="content-wrapper">
          <CompanyForm onAddCompany={handleAddCompany} />
          <CompanyList 
            companies={companies}
            onUpdateStatus={handleUpdateStatus}
          />
        </div>
      </main>

      <footer className="app-footer">
        Made with ❤️ for job seekers
      </footer>
    </div>
  );
}

export default App;
