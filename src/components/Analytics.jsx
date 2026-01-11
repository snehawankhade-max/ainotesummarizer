import React from 'react';
import { BarChart3, Zap } from 'lucide-react';
import { SUMMARY_MODES } from '../utils/constants';

const Analytics = ({ stats, summaries, darkMode }) => {
  const getModeUsage = () => {
    return SUMMARY_MODES.map(mode => {
      const count = summaries.filter(s => s.mode === mode.id).length;
      const percentage = stats.total > 0 ? (count / stats.total) * 100 : 0;
      return { ...mode, count, percentage };
    });
  };

  return (
    <div className="analytics-container">
      <h2 className={`analytics-title ${darkMode ? 'dark' : 'light'}`}>
        Your Study Analytics
      </h2>
      
      <div className="stats-grid">
        <div className={`stat-card blue ${darkMode ? 'dark' : 'light'}`}>
          <BarChart3 className="stat-icon" />
          <div className="stat-value">{stats.total}</div>
          <p className="stat-label">Total Summaries Created</p>
        </div>
        
        <div className={`stat-card purple ${darkMode ? 'dark' : 'light'}`}>
          <Zap className="stat-icon" />
          <div className="stat-value">{stats.thisWeek}</div>
          <p className="stat-label">Summaries This Week</p>
        </div>
      </div>

      <div className={`mode-usage ${darkMode ? 'dark' : 'light'}`}>
        <h3 className="usage-title">Mode Usage</h3>
        {getModeUsage().map(mode => (
          <div key={mode.id} className="usage-item">
            <div className="usage-header">
              <span className="usage-name">{mode.name}</span>
              <span className="usage-count">{mode.count}</span>
            </div>
            <div className={`usage-bar ${darkMode ? 'dark' : 'light'}`}>
              <div
                className="usage-fill"
                style={{ width: `${mode.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Analytics;