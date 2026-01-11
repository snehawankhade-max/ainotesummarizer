import React from 'react';
import { Sparkles, Save, Download } from 'lucide-react';

const SummaryOutput = ({ summary, onSave, onDownload, darkMode }) => {
  if (!summary) return null;

  return (
    <div className={`summary-container ${darkMode ? 'dark' : 'light'}`}>
      <div className="summary-header">
        <label className="summary-label">
          <Sparkles className="sparkle-icon" />
          AI Summary
        </label>
        <div className="summary-actions">
          <button
            onClick={onSave}
            className={`action-btn ${darkMode ? 'dark' : 'light'}`}
            title="Save Summary"
          >
            <Save className="action-icon" />
          </button>
          <button
            onClick={onDownload}
            className={`action-btn ${darkMode ? 'dark' : 'light'}`}
            title="Download"
          >
            <Download className="action-icon" />
          </button>
        </div>
      </div>
      <div className={`summary-content ${darkMode ? 'dark' : 'light'}`}>
        {summary}
      </div>
    </div>
  );
};

export default SummaryOutput;