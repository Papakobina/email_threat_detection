import React from 'react';

const ThreatResults = ({ analysis }) => {
  if (!analysis) return null;

  const getThreatLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'high': return '#dc3545';
      case 'medium': return '#fd7e14';
      case 'low': return '#28a745';
      default: return '#6c757d';
    }
  };

  const getThreatScoreColor = (score) => {
    if (score >= 70) return '#dc3545';
    if (score >= 40) return '#fd7e14';
    return '#28a745';
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="threat-results">
      <div className="results-header">
        <h3>Analysis Results</h3>
        <div className="timestamp">
          Analyzed: {formatTimestamp(analysis.created_at)}
        </div>
      </div>

      {/* Threat Score & Level */}
      <div className="threat-summary">
        <div className="threat-score">
          <div className="score-circle" style={{ borderColor: getThreatScoreColor(analysis.threat_score) }}>
            <span className="score-value" style={{ color: getThreatScoreColor(analysis.threat_score) }}>
              {analysis.threat_score}
            </span>
            <span className="score-label">Risk Score</span>
          </div>
        </div>
        
        <div className="threat-level">
          <span 
            className={`level-badge level-${analysis.threat_level?.toLowerCase()}`}
            style={{ backgroundColor: getThreatLevelColor(analysis.threat_level) }}
          >
            {analysis.threat_level} RISK
          </span>
        </div>

        <div className="confidence-score">
          <span>Confidence: {analysis.confidence || 80}%</span>
        </div>
      </div>

      {/* Threats Detected */}
      {analysis.threats_detected && analysis.threats_detected.length > 0 && (
        <div className="threats-section">
          <h4>Threats Detected</h4>
          <div className="threats-list">
            {analysis.threats_detected.map((threat, index) => (
              <div key={index} className="threat-item">
                <div className="threat-name">
                  {threat.replace('_', ' ').toUpperCase()}
                </div>
                {analysis.explanations && analysis.explanations[threat] && (
                  <div className="threat-explanation">
                    {analysis.explanations[threat]}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {analysis.recommendations && analysis.recommendations.length > 0 && (
        <div className="recommendations-section">
          <h4>Security Recommendations</h4>
          <ul className="recommendations-list">
            {analysis.recommendations.map((recommendation, index) => (
              <li key={index} className="recommendation-item">
                {recommendation}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Analysis ID */}
      <div className="analysis-footer">
        <small>Analysis ID: {analysis.id}</small>
      </div>
    </div>
  );
};

export default ThreatResults;
