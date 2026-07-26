import React, { useState, useEffect } from 'react';
import { Building2, Briefcase, MapPin, Link as LinkIcon, FileText, ArrowLeft, Save } from 'lucide-react';
import { api } from '../services/api';

export const EditJobPage = ({ job, onNavigate }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    location: '',
    status: 'Applied',
    jobLink: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (job) {
      setFormData({
        companyName: job.companyName || '',
        jobRole: job.jobRole || '',
        location: job.location || '',
        status: job.status || 'Applied',
        jobLink: job.jobLink || '',
        notes: job.notes || ''
      });
    }
  }, [job]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.updateJob(job._id, formData);
      if (res.success) {
        onNavigate('dashboard');
      } else {
        setError(res.message || 'Failed to update job.');
      }
    } catch (err) {
      setError('Server error while updating job.');
    } finally {
      setLoading(false);
    }
  };

  if (!job) return null;

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px' }}>
      <button onClick={() => onNavigate('dashboard')} className="btn-secondary" style={{ marginBottom: '24px', gap: '6px' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div className="glass-panel" style={{ padding: '36px' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '8px' }}>Edit Job Application</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '28px' }}>
          Update application status or interview notes for {job.companyName}
        </p>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#f87171', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Company Name *</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  className="form-input"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  required
                  style={{ paddingLeft: '40px' }}
                />
                <Building2 size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dark)' }} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Job Role / Title *</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  className="form-input"
                  value={formData.jobRole}
                  onChange={(e) => setFormData({ ...formData, jobRole: e.target.value })}
                  required
                  style={{ paddingLeft: '40px' }}
                />
                <Briefcase size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dark)' }} />
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Location</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  className="form-input"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  style={{ paddingLeft: '40px' }}
                />
                <MapPin size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dark)' }} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Application Status</label>
              <select
                className="form-select"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Job Listing Link</label>
            <div style={{ position: 'relative' }}>
              <input
                type="url"
                className="form-input"
                value={formData.jobLink}
                onChange={(e) => setFormData({ ...formData, jobLink: e.target.value })}
                style={{ paddingLeft: '40px' }}
              />
              <LinkIcon size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dark)' }} />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '28px' }}>
            <label className="form-label">Notes & Prep Details</label>
            <div style={{ position: 'relative' }}>
              <textarea
                className="form-textarea"
                rows="4"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                style={{ paddingLeft: '40px', paddingTop: '12px' }}
              ></textarea>
              <FileText size={18} style={{ position: 'absolute', left: '12px', top: '16px', color: 'var(--text-dark)' }} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button type="button" onClick={() => onNavigate('dashboard')} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              <Save size={18} /> {loading ? 'Updating...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
