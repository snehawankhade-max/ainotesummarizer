import React from 'react';
import { Upload, Sparkles } from 'lucide-react';
import '../styles/NoteInput.css';

const NoteInput = ({ notes, onNotesChange, onGenerate, loading, darkMode }) => {
  return (
    <div className={`note-input-container ${darkMode ? 'dark' : 'light'}`}>
      <div className="input-header">
        <label className="input-label">
          <Upload className="label-icon" />
          Your Study Notes
        </label>
        <span className="char-count">
          {notes.length} characters
        </span>
      </div>
      
      <textarea
        value={notes}
        onChange={(e) => onNotesChange(e.target.value)}
        placeholder="Paste your study notes, lecture transcripts, or textbook excerpts here..."
        className={`note-textarea ${darkMode ? 'dark' : 'light'}`}
      />
      
      <div className="input-actions">
        <button
          onClick={onGenerate}
          disabled={loading || !notes.trim()}
          className="generate-btn"
        >
          {loading ? (
            <>
              <div className="spinner" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="btn-icon" />
              Generate Summary
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default NoteInput;