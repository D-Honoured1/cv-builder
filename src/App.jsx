// App renders the three independent sections (each manages its own state)
import React from 'react';
import GeneralInfo from './components/GeneralInfo.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';

export default function App() {
  return (
    <div className="container">
      <header className="appHeader">
        <h1>CV Builder</h1>
        <p className="subtitle">Fill each section, submit to view, toggle back to edit — values persist.</p>
      </header>

      <main className="grid">
        <GeneralInfo />
        <Education />
        <Experience />
      </main>

      <footer className="footer">Built with React + Vite</footer>
    </div>
  );
}
