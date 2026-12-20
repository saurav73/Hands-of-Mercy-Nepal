/**
 * App entry point: mounts the root component inside StrictMode on #root.
 * LanguageProvider lives in App.tsx, so it is not repeated here.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
