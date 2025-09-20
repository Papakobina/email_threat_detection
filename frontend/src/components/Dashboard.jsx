import React, { useState, useEffect } from 'react';
import { emailAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const response = await emailAPI.getStats();
      setStats(response.data);
    } catch (err) {
      setError('Failed to load statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="dashboard loading">Loading statistics...</div>;
  if (error) return <div className="dashboard error">{error}</div>;
  if (!stats) return null;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Threat Analysis Dashboard</h2>
        <button onClick={fetchStats} className="btn btn-sm btn-secondary">
          Refresh
        </button>
      </div>

      <div className="stats-grid">
        {/* Total Analyses */}
        <div className="stat-card">
          <div className="stat-value">{stats.total_analyses}</div>
          <div className="stat-label">Total Analyses</div>
        </div>

        {/* Average Threat Score */}
        <div className="stat-card">
          <div className="stat-value">{stats.average_threat_score}</div>
          <div className="stat-label">Avg Threat Score</div>
        </div>

        {/* Threat Distribution */}
        <div className="stat-card threat-distribution">
          <h4>Threat Level Distribution</h4>
          <div className="distribution-bars">
            <div className="distribution-item">
              <span className="label">High Risk</span>
              <div className="bar-container">
                <div 
                  className="bar bar-high" 
                  style={{ 
                    width: stats.total_analyses > 0 
                      ? `${(stats.threat_distribution.HIGH / stats.total_analyses) * 100}%` 
                      : '0%' 
                  }}
                ></div>
              </div>
              <span className="count">{stats.threat_distribution.HIGH}</span>
            </div>
            
            <div className="distribution-item">
              <span className="label">Medium Risk</span>
              <div className="bar-container">
                <div 
                  className="bar bar-medium" 
                  style={{ 
                    width: stats.total_analyses > 0 
                      ? `${(stats.threat_distribution.MEDIUM / stats.total_analyses) * 100}%` 
                      : '0%' 
                  }}
                ></div>
              </div>
              <span className="count">{stats.threat_distribution.MEDIUM}</span>
            </div>
            
            <div className="distribution-item">
              <span className="label">Low Risk</span>
              <div className="bar-container">
                <div 
                  className="bar bar-low" 
                  style={{ 
                    width: stats.total_analyses > 0 
                      ? `${(stats.threat_distribution.LOW / stats.total_analyses) * 100}%` 
                      : '0%' 
                  }}
                ></div>
              </div>
              <span className="count">{stats.threat_distribution.LOW}</span>
            </div>
          </div>
        </div>

        {/* Common Threats */}
        {stats.common_threats && stats.common_threats.length > 0 && (
          <div className="stat-card common-threats">
            <h4>Most Common Threats</h4>
            <div className="threats-list">
              {stats.common_threats.slice(0, 5).map((item, index) => (
                <div key={index} className="threat-stat-item">
                  <span className="threat-name">
                    {item.threat.replace('_', ' ').toUpperCase()}
                  </span>
                  <span className="threat-count">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
