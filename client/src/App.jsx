import React, { useCallback, useEffect, useState } from 'react';
import ToolList from './components/ToolList';
import AddToolForm from './components/AddToolForm';
import './App.css';

function App() {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const fetchTools = useCallback(async () => {
    try {
      setLoadError('');
      const response = await fetch('/api/tools');
      if (!response.ok) throw new Error('Unable to load tools');
      setTools(await response.json());
    } catch (error) {
      console.error('Error fetching tools:', error);
      setLoadError('The community tools could not be loaded. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTools();
  }, [fetchTools]);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo"><span className="icon">🛠️</span><h1>Community Tool Library</h1></div>
        <p className="subtitle">Borrow what you need. Share what you own.</p>
      </header>
      <main className="app-content">
        <section><AddToolForm onToolAdded={fetchTools} /></section>
        <section>
          {loading ? <div className="loader">Loading tools...</div> : loadError ? <div className="error-message">{loadError}<button onClick={fetchTools}>Retry</button></div> : <ToolList tools={tools} onUpdateTool={fetchTools} />}
        </section>
      </main>
      <footer className="app-footer"><p>© 2026 Community Tool Library</p></footer>
    </div>
  );
}
export default App;
