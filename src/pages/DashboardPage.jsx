import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Briefcase, ExternalLink, Edit2, Trash2, Sparkles, Building2, MapPin, Calendar } from 'lucide-react';
import { api } from '../services/api';

export const DashboardPage = ({ onNavigate, onEditJob, onAddJob }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [aiTip, setAiTip] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const data = await api.getJobs();
      if (data.success) {
        setJobs(data.data || []);
      }
    } catch (err) {
      console.error('Failed to load jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickStatusChange = async (id, newStatus) => {
    try {
      const res = await api.updateJob(id, { status: newStatus });
      if (res.success) {
        setJobs(jobs.map(j => j._id === id ? { ...j, status: newStatus } : j));
      }
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job application?')) return;
    try {
      const res = await api.deleteJob(id);
      if (res.success) {
        setJobs(jobs.filter(j => j._id !== id));
      }
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const generateAiTip = (job) => {
    const tips = [
      `💡 Research ${job.companyName}'s core values and recent news before your interview.`,
      `🎯 Practice highlighting 2 key achievements relevant to ${job.jobRole}.`,
      `✉️ Send a 2-sentence follow-up thank you note 24 hours after speaking with them.`,
      `📊 Prepare a story about a challenge you solved in your previous projects.`
    ];
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setAiTip({ company: job.companyName, tip: randomTip });
  };

  // Filtering & Search Logic
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.companyName.toLowerCase().includes(search.toLowerCase()) ||
                          job.jobRole.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'All' || job.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Calculate Stat Counts
  const stats = {
    total: jobs.length,
    applied: jobs.filter(j => j.status === 'Applied').length,
    interview: jobs.filter(j => j.status === 'Interview').length,
    selected: jobs.filter(j => j.status === 'Selected').length,
    rejected: jobs.filter(j => j.status === 'Rejected').length,
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Applied': return <span className="badge-status badge-applied">Applied</span>;
      case 'Interview': return <span className="badge-status badge-interview">Interview</span>;
      case 'Selected': return <span className="badge-status badge-selected">Offer / Selected</span>;
      case 'Rejected': return <span className="badge-status badge-rejected">Rejected</span>;
      default: return null;
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px 80px' }}>
      {/* Top Banner & Quick Add */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Job Command Center</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Track, manage, and win your job applications</p>
        </div>
        <button onClick={onAddJob} className="btn-primary" style={{ padding: '12px 24px' }}>
          <Plus size={18} /> Add New Job
        </button>
      </div>

      {/* Stat Cards Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div className="glass-panel" style={{ padding: '20px', textAlign: 'center' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Tracked</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '4px' }}>{stats.total}</h2>
        </div>
        <div className="glass-panel" style={{ padding: '20px', textAlign: 'center', borderColor: 'rgba(59, 130, 246, 0.3)' }}>
          <span style={{ fontSize: '0.85rem', color: '#60a5fa' }}>Applied</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '4px', color: '#60a5fa' }}>{stats.applied}</h2>
        </div>
        <div className="glass-panel" style={{ padding: '20px', textAlign: 'center', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
          <span style={{ fontSize: '0.85rem', color: '#fbbf24' }}>Interviewing</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '4px', color: '#fbbf24' }}>{stats.interview}</h2>
        </div>
        <div className="glass-panel" style={{ padding: '20px', textAlign: 'center', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
          <span style={{ fontSize: '0.85rem', color: '#34d399' }}>Offers</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '4px', color: '#34d399' }}>{stats.selected}</h2>
        </div>
      </div>

      {/* AI Assistant Banner (If active) */}
      {aiTip && (
        <div className="glass-panel animate-fade-in" style={{
          padding: '20px 24px',
          marginBottom: '32px',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)',
          borderColor: 'rgba(99, 102, 241, 0.4)',
          position: 'relative'
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            <Sparkles size={24} style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>AI Advisor Tip for {aiTip.company}</h4>
              <p style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{aiTip.tip}</p>
            </div>
            <button onClick={() => setAiTip(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginLeft: 'auto' }}>✕</button>
          </div>
        </div>
      )}

      {/* Controls Bar: Search & Status Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '28px' }}>
        {/* Search */}
        <div style={{ position: 'relative', width: '320px', maxWidth: '100%' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Search company or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '40px' }}
          />
          <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dark)' }} />
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {['All', 'Applied', 'Interview', 'Selected', 'Rejected'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={filterStatus === status ? 'btn-primary' : 'btn-secondary'}
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs Grid / List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>Loading your applications...</div>
      ) : filteredJobs.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Briefcase size={48} style={{ color: 'var(--text-dark)', marginBottom: '16px' }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>No jobs found</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
            {search || filterStatus !== 'All' ? 'Try adjusting your search or filter' : 'You haven’t added any job applications yet!'}
          </p>
          <button onClick={onAddJob} className="btn-primary">
            <Plus size={18} /> Add Your First Job
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
          {filteredJobs.map(job => (
            <div key={job._id} className="glass-panel animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{job.jobRole}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                      <Building2 size={16} /> {job.companyName}
                    </div>
                  </div>
                  {getStatusBadge(job.status)}
                </div>

                <div style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} /> {job.location || 'Remote'}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} /> {new Date(job.appliedDate).toLocaleDateString()}
                  </span>
                </div>

                {job.notes && (
                  <p style={{
                    background: 'rgba(15, 23, 42, 0.5)',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    marginBottom: '16px',
                    borderLeft: '3px solid var(--primary)'
                  }}>
                    {job.notes}
                  </p>
                )}
              </div>

              <div>
                {/* Status Dropdown Quick Changer */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', marginBottom: '16px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status:</span>
                  <select
                    value={job.status}
                    onChange={(e) => handleQuickStatusChange(job._id, e.target.value)}
                    className="form-select"
                    style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                {/* Card Action Buttons */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
                  <button onClick={() => generateAiTip(job)} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem', gap: '4px' }}>
                    <Sparkles size={14} style={{ color: 'var(--accent-cyan)' }} /> AI Tip
                  </button>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    {job.jobLink && (
                      <a href={job.jobLink} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '6px 10px' }}>
                        <ExternalLink size={14} />
                      </a>
                    )}
                    <button onClick={() => onEditJob(job)} className="btn-secondary" style={{ padding: '6px 10px' }}>
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => handleDelete(job._id)} className="btn-danger">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
