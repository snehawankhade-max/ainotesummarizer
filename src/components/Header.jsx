import React from 'react';
import { Brain, Sun, Moon } from 'lucide-react';
import '../styles/Header.css';

const Header = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className={`header ${darkMode ? 'dark' : 'light'}`}>
      <div className="header-container">
        <div className="header-content">
          <div className="header-brand">
            <div className="logo">
              <Brain className="logo-icon" />
            </div>
            <div className="brand-text">
              <h1 className="brand-title">AI Study Summarizer</h1>
              <p className="brand-subtitle">Transform your notes into knowledge</p>
            </div>
          </div>
          <button
            onClick={toggleDarkMode}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <Sun className="theme-icon sun" />
            ) : (
              <Moon className="theme-icon moon" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;