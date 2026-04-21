import React, { useState, useEffect, useRef } from 'react';
import { tokenize, lcsLength, calculateSimilarity, getMatchingWords } from './utils/plagiarism';
import './App.css';

const App = () => {
  const [doc1, setDoc1] = useState('');
  const [doc2, setDoc2] = useState('');
  const [results, setResults] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [animProgress, setAnimProgress] = useState(0);

  // Toggle Theme
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Run Detection
  const handleDetect = () => {
    if (!doc1.trim() && !doc2.trim()) return;

    setIsProcessing(true);
    setResults(null);
    setAnimProgress(0);

    // Minor delay to show processing state
    setTimeout(() => {
      const tokens1 = tokenize(doc1);
      const tokens2 = tokenize(doc2);
      const lcs = lcsLength(tokens1, tokens2);
      const similarity = calculateSimilarity(lcs, tokens1.length, tokens2.length);
      const matches = getMatchingWords(tokens1, tokens2);

      const finalResults = {
        similarity: parseFloat(similarity.toFixed(2)),
        lcsLen: lcs,
        n1: tokens1.length,
        n2: tokens2.length,
        matches: matches
      };

      setResults(finalResults);
      setIsProcessing(false);
      animateProgress(finalResults.similarity);
    }, 600);
  };

  const animateProgress = (target) => {
    let current = 0;
    const interval = setInterval(() => {
      if (current >= target) {
        setAnimProgress(target);
        clearInterval(interval);
      } else {
        current += 1.5;
        setAnimProgress(Math.min(current, target));
      }
    }, 16);
  };

  const handleClear = () => {
    setDoc1('');
    setDoc2('');
    setResults(null);
    setAnimProgress(0);
  };

  const getVerdict = (pct) => {
    if (pct >= 70) return { text: 'HIGH PLAGIARISM DETECTED', color: 'var(--danger)' };
    if (pct >= 40) return { text: 'MODERATE SIMILARITY', color: 'var(--warning)' };
    return { text: 'LOW SIMILARITY — LIKELY ORIGINAL', color: 'var(--success)' };
  };

  return (
    <div className={`app-container ${theme}`}>
      <header className="glass">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">⟨</span>
            <h1>Plagiarism Detector</h1>
            <span className="logo-icon">⟩</span>
          </div>
          <div className="subtitle">LCS • Dynamic Programming</div>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? '☀ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </header>

      <main>
        <section className="editors-section">
          <div className="editor-card glass fade-in">
            <div className="card-header">
              <h3>📄 Document 1</h3>
              <label className="upload-btn">
                ⬆ Upload TXT
                <input 
                  type="file" 
                  accept=".txt" 
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (re) => setDoc1(re.target.result);
                      reader.readAsText(file);
                    }
                  }} 
                  style={{ display: 'none' }}
                />
              </label>
            </div>
            <textarea 
              placeholder="Paste or type text here..."
              value={doc1}
              onChange={(e) => setDoc1(e.target.value)}
            />
          </div>

          <div className="divider"></div>

          <div className="editor-card glass fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="card-header">
              <h3>📄 Document 2</h3>
              <label className="upload-btn">
                ⬆ Upload TXT
                <input 
                  type="file" 
                  accept=".txt" 
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (re) => setDoc2(re.target.result);
                      reader.readAsText(file);
                    }
                  }} 
                  style={{ display: 'none' }}
                />
              </label>
            </div>
            <textarea 
              placeholder="Paste or type text here..."
              value={doc2}
              onChange={(e) => setDoc2(e.target.value)}
            />
          </div>
        </section>

        <section className="controls">
          <button 
            className={`btn-primary ${isProcessing ? 'loading' : ''}`}
            onClick={handleDetect}
            disabled={isProcessing || (!doc1.trim() && !doc2.trim())}
          >
            {isProcessing ? 'Processing...' : '🔍 Detect Plagiarism'}
          </button>
          <button className="btn-secondary" onClick={handleClear}>🗑 Clear All</button>
          <div className="status">{isProcessing ? 'Analyzing tokens...' : 'Ready'}</div>
        </section>

        {results && (
          <section className="results-panel glass fade-in">
            <div className="percentage-display">
              <div className="pct-value" style={{ color: getVerdict(results.similarity).color }}>
                {animProgress.toFixed(2)}%
              </div>
              <div className="verdict" style={{ color: getVerdict(results.similarity).color }}>
                {getVerdict(results.similarity).text}
              </div>
            </div>

            <div className="results-details">
              <div className="progress-container">
                <div 
                  className="progress-bar" 
                  style={{ 
                    width: `${animProgress}%`, 
                    backgroundColor: getVerdict(results.similarity).color 
                  }}
                ></div>
              </div>
              <div className="stats">
                <span>LCS length: <strong>{results.lcsLen}</strong> words</span>
                <span>Doc 1: <strong>{results.n1}</strong> words</span>
                <span>Doc 2: <strong>{results.n2}</strong> words</span>
              </div>
              
              <div className="matching-words">
                <h4>Matching Words</h4>
                <div className="matches-grid">
                  {results.matches.length > 0 ? (
                    results.matches.slice(0, 50).map((word, i) => (
                      <span key={i} className="word-tag">{word}</span>
                    ))
                  ) : (
                    <span className="no-matches">(no common words found)</span>
                  )}
                  {results.matches.length > 50 && <span className="more">+{results.matches.length - 50} more</span>}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer>
        <p>Algorithm: LCS Dynamic Programming • Similarity = (2 × LCS) / (|D1| + |D2|) × 100</p>
      </footer>
    </div>
  );
};

export default App;
