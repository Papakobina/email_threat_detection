import React, { useState } from 'react';
import { emailAPI } from '../services/api';

const EmailAnalyzer = ({ onAnalysisComplete }) => {
  const [formData, setFormData] = useState({
    email_content: '',
    sender_email: '',
    subject: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email_content.trim()) {
      setError('Email content is required');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await emailAPI.analyzeEmail(formData);
      onAnalysisComplete(response.data);
      
      // Clear form after successful analysis
      setFormData({
        email_content: '',
        sender_email: '',
        subject: ''
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setFormData({
      email_content: '',
      sender_email: '',
      subject: ''
    });
    setError(null);
  };

  return (
    <div className="email-analyzer">
      <div className="analyzer-header">
        <h2>Email Threat Analyzer</h2>
        <p>Paste your email content below to analyze for potential security threats</p>
      </div>

      <form onSubmit={handleSubmit} className="analyzer-form">
        <div className="form-group">
          <label htmlFor="sender_email">Sender Email (optional)</label>
          <input
            type="email"
            id="sender_email"
            name="sender_email"
            value={formData.sender_email}
            onChange={handleInputChange}
            placeholder="sender@example.com"
            disabled={isAnalyzing}
          />
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject (optional)</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            placeholder="Email subject line"
            disabled={isAnalyzing}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email_content">Email Content *</label>
          <textarea
            id="email_content"
            name="email_content"
            value={formData.email_content}
            onChange={handleInputChange}
            placeholder="Paste the full email content here..."
            rows="12"
            required
            disabled={isAnalyzing}
          />
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="form-actions">
          <button 
            type="button" 
            onClick={handleClear}
            className="btn btn-secondary"
            disabled={isAnalyzing}
          >
            Clear
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isAnalyzing || !formData.email_content.trim()}
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Email'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmailAnalyzer;
