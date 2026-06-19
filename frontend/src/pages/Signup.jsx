import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, User, Lock } from 'lucide-react';

const Signup = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [status, setStatus] = useState({ loading: false, error: null, success: false });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: null, success: false });
    try {
      await axios.post('http://localhost:5000/api/auth/signup', credentials);
      setStatus({ loading: false, error: null, success: true });
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setStatus({ 
        loading: false, 
        error: err.response?.data?.message || 'Signup failed', 
        success: false 
      });
    }
  };

  return (
    <div className="flex items-center justify-center animate-fade-in" style={{ minHeight: 'calc(100vh - 80px)' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '420px', padding: '3rem 2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '16px', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(192, 132, 252, 0.2))', marginBottom: '1rem' }}>
            <Shield size={28} color="var(--accent)" />
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Create Admin</h2>
          <p style={{ color: 'var(--text-muted)' }}>Set up a new administrator account.</p>
        </div>
        
        {status.success && (
          <div className="alert alert-success" style={{ marginBottom: '1.5rem', fontSize: '0.9rem', padding: '0.75rem 1rem' }}>
            Account created! Redirecting to login...
          </div>
        )}

        {status.error && (
          <div className="alert alert-error" style={{ marginBottom: '1.5rem', fontSize: '0.9rem', padding: '0.75rem 1rem' }}>
            {status.error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ position: 'relative' }}>
            <label className="form-label">Username</label>
            <div style={{ position: 'relative' }}>
              <User size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input type="text" name="username" value={credentials.username} onChange={handleChange} className="form-input" style={{ paddingLeft: '2.75rem' }} required placeholder="Choose a username" />
            </div>
          </div>
          <div className="form-group" style={{ position: 'relative', marginBottom: '2rem' }}>
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input type="password" name="password" value={credentials.password} onChange={handleChange} className="form-input" style={{ paddingLeft: '2.75rem' }} required placeholder="Create a secure password" />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }} disabled={status.loading}>
            {status.loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Already have an account? </span>
          <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}>Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
