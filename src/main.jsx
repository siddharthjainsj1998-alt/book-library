import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/theme.css';
import './styles/sections.css';
import './styles/book3d.css';
import './styles/modals.css';
import './styles/editorial.css';
import './styles/features.css';
import './styles/extras.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Register offline-capable PWA service worker (free, native browser API)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
