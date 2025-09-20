import React, { useState, useEffect } from 'react';
import { emailAPI } from '../services/api';

const HistoryTable = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await emailAPI.getHistory();
      setHistory(response.data);
    } catch (err) {
      setError('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const getThreatLevelClass = (score) => {
    if (score >= 70) return 'high';
    if (score >= 40) return 'medium';
    return 'low';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const truncateText = (text, maxLength = 50) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (loading) return <div className="history-table loading">Loading history...</div>;
  if (error) return <div className="history-table error">{error}</div>;

  return (
    <div className="history-table">
      <div className="table-header">
        <h3>Analysis History</h3>
        <button onClick={fetchHistory} className="btn btn-sm btn-secondary">
          Refresh
        </button>
      </div>

      {history.length === 0 ? (
        <div className="no-data">
          <p>No analyses performed yet.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="analysis-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Sender</th>
                <th>Subject</th>
                <th>Content Preview</th>
                <th>Threat Score</th>
                <th>Threats</th>
              </tr>
            </thead>
            <tbody>
              {history.map((analysis) => (
                <tr key={analysis.id}>
                  <td className="date-cell">
                    {formatDate(analysis.created_at)}
                  </td>
                  <td className="sender-cell">
                    {analysis.sender_email || 'N/A'}
                  </td>
                  <td className="subject-cell">
                    {truncateText(analysis.subject || 'No subject', 30)}
                  </td>
                  <td className="content-cell">
                    {truncateText(analysis.email_content, 60)}
                  </td>
                  <td className="score-cell">
                    <span 
                      className={`threat-score score-${getThreatLevelClass(analysis.threat_score)}`}
                    >
                      {analysis.threat_score}
                    </span>
                  </td>
                  <td className="threats-cell">
                    {analysis.threats_detected && analysis.threats_detected.length > 0 ? (
                      <div className="threats-tags">
                        {analysis.threats_detected.slice(0, 2).map((threat, index) => (
                          <span key={index} className="threat-tag">
                            {threat.replace('_', ' ')}
                          </span>
                        ))}
                        {analysis.threats_detected.length > 2 && (
                          <span className="more-threats">
                            +{analysis.threats_detected.length - 2}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="no-threats">None</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default HistoryTable;
