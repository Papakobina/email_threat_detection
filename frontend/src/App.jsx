import React, { useState } from 'react';
import EmailAnalyzer from './components/EmailAnalyzer';
import ThreatResults from './components/ThreatResults';
import Dashboard from './components/Dashboard';
import HistoryTable from './components/HistoryTable';
import './App.css';

function App() {
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [activeTab, setActiveTab] = useState('analyzer');

  const handleAnalysisComplete = (analysisResult) => {
    setCurrentAnalysis(analysisResult);
    // Optionally switch to results view
    // setActiveTab('results');
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'analyzer':
        return (
          <div className="tab-content">
            <EmailAnalyzer onAnalysisComplete={handleAnalysisComplete} />
            {currentAnalysis && <ThreatResults analysis={currentAnalysis} />}
          </div>
        );
      case 'dashboard':
        return <Dashboard />;
      case 'history':
        return <HistoryTable />;
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <h1>Email Threat Detection System</h1>
          <p>AI-powered email security analysis</p>
        </div>
      </header>

      <nav className="app-nav">
        <div className="container">
          <div className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'analyzer' ? 'active' : ''}`}
              onClick={() => setActiveTab('analyzer')}
            >
              📧 Email Analyzer
            </button>
            <button
              className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              📊 Dashboard
            </button>
            <button
              className={`nav-tab ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              📜 History
            </button>
          </div>
        </div>
      </nav>

      <main className="app-main">
        <div className="container">
          {renderActiveTab()}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>&copy; 2024 Email Threat Detection System. Built with Django & React.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
