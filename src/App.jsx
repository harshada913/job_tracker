import React, { useState, useEffect } from 'react';
import { LogOut, Briefcase, Home } from 'lucide-react';
import { useAuth } from './context/AuthContext';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { DashboardPage } from './pages/DashboardPage';
import { AddJobPage } from './pages/AddJobPage';
import { EditJobPage } from './pages/EditJobPage';

// Pages that require the user to be logged in.
const PROTECTED_PAGES = ['dashboard', 'add', 'edit'];

export const App = () => {
  const { user, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedJob, setSelectedJob] = useState(null);

  // Route protection: if someone lands on a protected page without being
  // logged in (e.g. token expired, or they typed the state manually),
  // send them to the login page instead.
  useEffect(() => {
    if (PROTECTED_PAGES.includes(currentPage) && !user) {
      setCurrentPage('login');
    }
  }, [currentPage, user]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };
  <div>
    heloo
  </div>

  const handleAddJob = () => {
    setCurrentPage('add');
  };

  const handleEditJob = (job) => {
    setSelectedJob(job);
    setCurrentPage('edit');
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('landing');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'signup':
        return <SignupPage onNavigate={handleNavigate} />;
      case 'dashboard':
        return (
          <DashboardPage
            onNavigate={handleNavigate}
            onAddJob={handleAddJob}
            onEditJob={handleEditJob}
          />
        );
      case 'add':
        return <AddJobPage onNavigate={handleNavigate} />;
      case 'edit':
        return <EditJobPage job={selectedJob} onNavigate={handleNavigate} />;
      case 'landing':
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <>
      {/* Fixed decorative background, defined in index.css */}
      <div className="bg-mesh">
        <div className="mesh-circle-1"></div>
        <div className="mesh-circle-2"></div>
      </div>

      {/* Simple top navigation bar */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 32px',
          borderBottom: '1px solid var(--border-color)'
        }}
      >
        <div
          onClick={() => handleNavigate(user ? 'dashboard' : 'landing')}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
        >
          <Briefcase size={22} style={{ color: 'var(--primary)' }} />
          <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>AI Job Tracker</span>
        </div>

<div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
  <button
    onClick={() => handleNavigate('landing')}
    className="btn-secondary"
    style={{ gap: '6px' }}
  >
    <Home size={16} /> Home
  </button>

  {user && (
    <button
      onClick={handleLogout}
      className="btn-secondary"
      style={{ gap: '6px' }}
    >
      <LogOut size={16} /> Logout ({user.name})
    </button>
  )}
</div>
      </header>

      <main>{renderPage()}</main>
    </>
  );
};
