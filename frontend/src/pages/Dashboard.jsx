import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { Search, Trash2, MessageSquare, Activity, Users, Flame } from 'lucide-react';

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterScore, setFilterScore] = useState('ALL');

  const token = localStorage.getItem('adminToken');
  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/leads', axiosConfig);
      setLeads(res.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching leads:', error);
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, currentStatus) => {
    const statuses = ['new', 'contacted', 'converted', 'lost'];
    const nextStatusIndex = (statuses.indexOf(currentStatus) + 1) % statuses.length;
    const newStatus = statuses[nextStatusIndex];

    try {
      await axios.put(`http://localhost:5000/api/leads/${id}`, { status: newStatus }, axiosConfig);
      fetchLeads();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await axios.delete(`http://localhost:5000/api/leads/${id}`, axiosConfig);
        fetchLeads();
      } catch (error) {
        console.error('Error deleting lead:', error);
      }
    }
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterScore === 'ALL' || lead.aiScore === filterScore;
    return matchesSearch && matchesFilter;
  });

  // Chart Data
  const scoreCounts = leads.reduce((acc, lead) => {
    acc[lead.aiScore] = (acc[lead.aiScore] || 0) + 1;
    return acc;
  }, {});

  const chartData = [
    { name: 'HOT', value: scoreCounts['HOT'] || 0, color: '#ef4444' },
    { name: 'WARM', value: scoreCounts['WARM'] || 0, color: '#f59e0b' },
    { name: 'COLD', value: scoreCounts['COLD'] || 0, color: '#3b82f6' },
  ].filter(item => item.value > 0);

  if (loading) return (
    <div className="flex items-center justify-center" style={{ height: 'calc(100vh - 80px)' }}>
      <div className="flex-col items-center flex">
        <svg className="animate-spin" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'spin 1s linear infinite', marginBottom: '1rem' }}><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>
        <span style={{ color: 'var(--text-muted)' }}>Loading Dashboard...</span>
      </div>
      <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div className="container animate-fade-in">
      <div className="flex justify-between items-center" style={{ marginBottom: '2.5rem' }}>
        <div>
          <h1 className="gradient-text" style={{ fontSize: '2.2rem', marginBottom: '0.25rem' }}>Lead Intelligence</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Monitor and manage your AI-classified leads.</p>
        </div>
      </div>

      <div className="grid grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="glass-card flex items-center gap-4" style={{ padding: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', color: 'var(--primary)' }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{leads.length}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Leads</div>
          </div>
        </div>
        <div className="glass-card flex items-center gap-4" style={{ padding: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', color: 'var(--hot)' }}>
            <Flame size={24} />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{scoreCounts['HOT'] || 0}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Hot Leads</div>
          </div>
        </div>
        <div className="glass-card flex items-center gap-4" style={{ padding: '1.5rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: 'var(--success)' }}>
            <Activity size={24} />
          </div>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{leads.filter(l => l.status === 'converted').length}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Converted</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3">
        {/* Analytics Card */}
        <div className="glass-card flex-col" style={{ gridColumn: 'span 1' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Classification Split</h3>
          {chartData.length > 0 ? (
            <div style={{ flex: 1, minHeight: '250px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' }} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 20, 35, 0.95)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white', backdropFilter: 'blur(10px)' }} 
                    itemStyle={{ color: 'white' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center" style={{ flex: 1, color: 'var(--text-muted)', minHeight: '250px' }}>No lead data available</div>
          )}
        </div>

        {/* Filters and List */}
        <div className="glass-card" style={{ gridColumn: 'span 2' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Lead Pipeline</h3>
            <div className="flex gap-4" style={{ width: '60%' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                <input 
                  type="text" 
                  placeholder="Search by name or email..." 
                  className="form-input" 
                  style={{ paddingLeft: '2.5rem', paddingRight: '1rem', paddingTop: '0.6rem', paddingBottom: '0.6rem' }}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <select 
                className="form-select" 
                style={{ width: '130px', paddingTop: '0.6rem', paddingBottom: '0.6rem' }}
                value={filterScore}
                onChange={(e) => setFilterScore(e.target.value)}
              >
                <option value="ALL">All Scores</option>
                <option value="HOT">HOT</option>
                <option value="WARM">WARM</option>
                <option value="COLD">COLD</option>
              </select>
            </div>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Budget</th>
                  <th>Timeline</th>
                  <th>AI Score</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.length > 0 ? (
                  filteredLeads.map(lead => (
                    <tr key={lead._id}>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.2rem' }}>{lead.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{lead.email}</div>
                      </td>
                      <td style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{lead.budget}</td>
                      <td style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{lead.timeline}</td>
                      <td>
                        <span className={`badge badge-${lead.aiScore.toLowerCase()}`}>
                          {lead.aiScore}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="btn-secondary" 
                          style={{ 
                            padding: '0.25rem 0.75rem', 
                            fontSize: '0.75rem', 
                            borderRadius: '999px',
                            fontWeight: 600,
                            border: '1px solid var(--glass-border-strong)',
                            background: lead.status === 'converted' ? 'var(--success-bg)' : 'transparent',
                            color: lead.status === 'converted' ? 'var(--success)' : 'inherit',
                            cursor: 'pointer'
                          }}
                          onClick={() => handleUpdateStatus(lead._id, lead.status)}
                        >
                          {lead.status.toUpperCase()}
                        </button>
                      </td>
                      <td>
                        <div className="flex justify-end gap-2">
                          <button 
                            className="btn-secondary" 
                            style={{ padding: '0.5rem', borderRadius: '8px', cursor: 'pointer', border: '1px solid transparent' }}
                            title={lead.aiReason}
                            onClick={() => alert(`AI Reason: ${lead.aiReason}\n\nProject: ${lead.projectDetails}`)}
                            onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--glass-border-strong)'}
                            onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
                          >
                            <MessageSquare size={16} color="var(--primary)" />
                          </button>
                          <button 
                            className="btn-secondary" 
                            style={{ padding: '0.5rem', borderRadius: '8px', cursor: 'pointer', border: '1px solid transparent' }}
                            onClick={() => handleDelete(lead._id)}
                            onMouseOver={(e) => e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)'}
                            onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
                          >
                            <Trash2 size={16} color="var(--hot)" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      No leads found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
