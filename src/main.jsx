// Entry point: renders the App into #root
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// import global styles once
import './styles/global.css';
import './styles/layout.css';
import './styles/form.css';
import './styles/display.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
