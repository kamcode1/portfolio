import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import '../styles.css';

const root = document.getElementById('root');
// The build prerenders the page into #root; hydrate it rather than re-rendering.
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
