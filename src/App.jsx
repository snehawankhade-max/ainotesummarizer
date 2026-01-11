import React, { useState, useEffect } from 'react';
import { Sparkles, Save, BarChart3 } from 'lucide-react';
import Header from './components/Header';
import ModeSelector from './components/ModeSelector';
import NoteInput from './components/NoteInput';
import SummaryOutput from './components/SummaryOutput';
import SavedSummaries from './components/SavedSummaries';
import Analytics from './components/Analytics';
import aiService from './services/aiService';
import storageService from './services/storageService';
import { SUMMARY_MODES } from './utils/constants';
import './styles/App.css';

function App() {
  const [notes, setNotes] = useState('');
  const [summary, setSummary] = useState('');
  const [summaryMode, setSummaryMode] = useState('brief');
  const [loading, setLoading] = useState(false);
  const [savedSummaries, setSavedSummaries] = useState([]);
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('summarize');
  const [stats, setStats] = useState({ total: 0, thisWeek: 0 });

  useEffect(() => {
    loadSavedSummaries();
  }, []);

  const loadSavedSummaries = async () => {
    const summaries = await storageService.loadAllSummaries();
    setSavedSummaries(summaries);
    setStats(storageService.calculateStats(summaries));
  };

  const handleGenerateSummary = async () => {
    if (!notes.trim()) {
      setSummary('⚠️ Please enter some notes to summarize!');
      return;
    }

    setLoading(true);
    setSummary('');

    try {
      const mode = SUMMARY_MODES.find(m => m.id === summaryMode);
      const prompt = mode.prompt(notes);
      const result = await aiService.generateSummary(prompt, summaryMode);
      setSummary(result);
    } catch (error) {
      setSummary('❌ Error generating summary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSummary = async () => {
    if (!summary || summary.startsWith('⚠️') || summary.startsWith('❌')) return;

    const summaryObj = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      mode: summaryMode,
      original: notes.substring(0, 200),
      summary: summary,
      title: notes.substring(0, 50).trim() + '...'
    };

    await storageService.saveSummary(summaryObj);
    await loadSavedSummaries();
  };

  const handleDeleteSummary = async (id) => {
    await storageService.deleteSummary(id);
    await loadSavedSummaries();
  };

  const handleLoadSummary = (saved) => {
    setNotes(saved.original);
    setSummary(saved.summary);
    setSummaryMode(saved.mode);
    setActiveTab('summarize');
  };

  const handleDownloadSummary = () => {
    const blob = new Blob([summary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `summary-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: 'summarize', name: 'Summarize', icon: Sparkles },
    { id: 'saved', name: 'Saved', icon: Save },
    { id: 'stats', name: 'Analytics', icon: BarChart3 }
  ];

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
      
      <div className={`tabs ${darkMode ? 'dark' : 'light'}`}>
        <div className="tabs-container">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            >
              <tab.icon className="tab-icon" />
              <span className="tab-name">{tab.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="main-content">
        {activeTab === 'summarize' && (
          <div className="content-section">
            <ModeSelector
              modes={SUMMARY_MODES}
              selectedMode={summaryMode}
              onModeSelect={setSummaryMode}
              darkMode={darkMode}
            />
            <NoteInput
              notes={notes}
              onNotesChange={setNotes}
              onGenerate={handleGenerateSummary}
              loading={loading}
              darkMode={darkMode}
            />
            <SummaryOutput
              summary={summary}
              onSave={handleSaveSummary}
              onDownload={handleDownloadSummary}
              darkMode={darkMode}
            />
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="content-section">
            <h2 className={`section-title ${darkMode ? 'dark' : 'light'}`}>
              Saved Summaries ({savedSummaries.length})
            </h2>
            <SavedSummaries
              summaries={savedSummaries}
              onLoad={handleLoadSummary}
              onDelete={handleDeleteSummary}
              darkMode={darkMode}
            />
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="content-section">
            <Analytics
              stats={stats}
              summaries={savedSummaries}
              darkMode={darkMode}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;