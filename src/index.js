import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './App.css'; // Importing our styles

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
