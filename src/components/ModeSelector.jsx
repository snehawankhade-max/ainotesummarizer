import React from 'react';
import { BookOpen, Sparkles, FileText, Brain, Zap, GraduationCap } from 'lucide-react';
import '../styles/ModeSelector.css';

const MODE_ICONS = {
  brief: Zap,
  detailed: FileText,
  keypoints: BookOpen,
  flashcards: Brain,
  studyguide: GraduationCap,
  explain: Sparkles
};

const ModeSelector = ({ modes, selectedMode, onModeSelect, darkMode }) => {
  return (
    <div className="mode-selector">
      {modes.map(mode => {
        const Icon = MODE_ICONS[mode.id];
        return (
          <button
            key={mode.id}
            onClick={() => onModeSelect(mode.id)}
            className={`mode-card ${selectedMode === mode.id ? 'active' : ''} ${darkMode ? 'dark' : 'light'}`}
          >
            <Icon className={`mode-icon ${selectedMode === mode.id ? 'active' : ''}`} />
            <div className={`mode-name ${selectedMode === mode.id ? 'active' : ''}`}>
              {mode.name}
            </div>
            <div className="mode-desc">{mode.desc}</div>
          </button>
        );
      })}
    </div>
  );
};

export default ModeSelector;