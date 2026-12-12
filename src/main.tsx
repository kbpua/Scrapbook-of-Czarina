import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import '@fontsource/caveat/latin-600.css';
import '@fontsource/courier-prime/latin-400.css';
import '@fontsource/dm-sans/latin-400.css';
import './styles/theme.css';
import App from './App';
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
