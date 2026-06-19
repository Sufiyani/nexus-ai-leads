import React, { useState } from 'react';
import axios from 'axios';

const InquiryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    timeline: '',
    projectDetails: ''
  });
  const [status, setStatus] = useState({ loading: false, error: null, success: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: null, success: false });
    try {
      await axios.post('http://localhost:5000/api/leads', formData);
      setStatus({ loading: false, error: null, success: true });
      setFormData({ name: '', email: '', budget: '', timeline: '', projectDetails: '' });
      setTimeout(() => setStatus({ loading: false, error: null, success: false }), 5000);
    } catch (error) {
      setStatus({ 
        loading: false, 
        error: error.response?.data?.message || 'Something went wrong. Please try again.', 
        success: false 
      });
    }
  };

  return (
    <div className="container animate-fade-in flex justify-center items-center" style={{ minHeight: 'calc(100vh - 80px)' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '700px', padding: '3.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }} className="gradient-text">Start Your Project</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '80%', margin: '0 auto' }}>
            Tell us about your vision, and our AI will instantly process your inquiry and get our team started.
          </p>
        </div>

        {status.success && (
          <div className="alert alert-success">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <div>
              <strong style={{ display: 'block' }}>Success!</strong>
              <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>Your inquiry has been submitted and is being analyzed by our AI.</span>
            </div>
          </div>
        )}
        
        {status.error && (
          <div className="alert alert-error">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            <div>
              <strong style={{ display: 'block' }}>Error</strong>
              <span style={{ fontSize: '0.9rem', opacity: 0.9 }}>{status.error}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-input" required placeholder="E.g., Jane Doe" />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" required placeholder="jane@company.com" />
            </div>
          </div>

          <div className="grid grid-cols-2">
            <div className="form-group">
              <label className="form-label">Estimated Budget</label>
              <select name="budget" value={formData.budget} onChange={handleChange} className="form-select" required>
                <option value="" disabled>Select a range</option>
                <option value="<$1000">Less than $1,000</option>
                <option value="$1000-$5000">$1,000 - $5,000</option>
                <option value="$5000-$10000">$5,000 - $10,000</option>
                <option value=">$10000">More than $10,000</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Timeline</label>
              <select name="timeline" value={formData.timeline} onChange={handleChange} className="form-select" required>
                <option value="" disabled>Select urgency</option>
                <option value="ASAP">ASAP (Urgent)</option>
                <option value="1-3 Months">1-3 Months</option>
                <option value="3-6 Months">3-6 Months</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Project Details</label>
            <textarea name="projectDetails" value={formData.projectDetails} onChange={handleChange} className="form-textarea" rows="4" required placeholder="Describe your project, goals, and any specific requirements..."></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }} disabled={status.loading}>
            {status.loading ? (
              <span className="flex items-center gap-4 justify-center">
                <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite' }}><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>
                Processing...
              </span>
            ) : 'Send Inquiry'}
          </button>
        </form>
        <style>{`
          @keyframes spin { 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    </div>
  );
};

export default InquiryForm;
