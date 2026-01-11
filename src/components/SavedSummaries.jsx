import React from 'react';
import { Save, Trash2 } from 'lucide-react';
import { SUMMARY_MODES } from '../utils/constants';

const SavedSummaries = ({ summaries, onLoad, onDelete, darkMode }) => {
  if (summaries.length === 0) {
    return (
      <div className={`empty-state ${darkMode ? 'dark' : 'light'}`}>
        <Save className="empty-icon" />
        <p className="empty-text">
          No saved summaries yet. Generate and save your first summary!
        </p>
      </div>
    );
  }

  return (
    <div className="saved-list">
      {summaries.map(saved => {
        const modeName = SUMMARY_MODES.find(m => m.id === saved.mode)?.name;
        
        return (
          <div
            key={saved.id}
            className={`saved-card ${darkMode ? 'dark' : 'light'}`}
          >
            <div className="saved-content" onClick={() => onLoad(saved)}>
              <div className="saved-meta">
                <span className="mode-badge">
                  {modeName}
                </span>
                <span className="saved-date">
                  {new Date(saved.timestamp).toLocaleDateString()}
                </span>
              </div>
              <p className="saved-title">{saved.title}</p>
              <p className="saved-preview">{saved.summary}</p>
            </div>
            <button
              onClick={() => onDelete(saved.id)}
              className="delete-btn"
            >
              <Trash2 className="delete-icon" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default SavedSummaries;