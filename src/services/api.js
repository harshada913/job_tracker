// Centralized API Service for communicating with Express Backend

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth API
  signup: async (userData) => {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return res.json();
  },

  login: async (credentials) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return res.json();
  },

  // Job CRUD API
  getJobs: async () => {
    const res = await fetch('/api/jobs', {
      method: 'GET',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  createJob: async (jobData) => {
    const res = await fetch('/api/jobs', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(jobData)
    });
    return res.json();
  },

  updateJob: async (id, jobData) => {
    const res = await fetch(`/api/jobs/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(jobData)
    });
    return res.json();
  },

  deleteJob: async (id) => {
    const res = await fetch(`/api/jobs/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  }
};
