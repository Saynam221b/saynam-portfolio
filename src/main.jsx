import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/overpass';
import App from './App.jsx';
import './index.css';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The built page arrives already rendered (scripts/prerender.js); the dev server's is empty.
if (root.firstElementChild) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
