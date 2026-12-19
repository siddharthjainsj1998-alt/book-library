import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/theme.css';
import './styles/sections.css';
import './styles/book3d.css';
import './styles/modals.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
