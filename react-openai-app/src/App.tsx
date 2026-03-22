import React, { useState } from 'react';
import Chat from './components/Chat';
import './App.css';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [submittedKey, setSubmittedKey] = useState('');

  const handleKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedKey(apiKey);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>React + OpenAI Chat</h1>
      </header>
      {!submittedKey ? (
        <div className="api-key-form">
          <form onSubmit={handleKeySubmit}>
            <label htmlFor="apiKey">Enter your OpenAI API Key to start:</label>
            <input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-..."
              required
            />
            <button type="submit" disabled={!apiKey.trim()}>
              Start Chat
            </button>
          </form>
        </div>
      ) : (
        <Chat apiKey={submittedKey} onReset={() => { setSubmittedKey(''); setApiKey(''); }} />
      )}
    </div>
  );
}

export default App;
