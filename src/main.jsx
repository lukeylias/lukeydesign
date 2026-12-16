import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import HomePage from './HomePage';

// The previous portfolio is still in this repo (src/App.jsx and the
// components, data, and styles it uses). It is not mounted, so none of
// its routes are rendered. To restore it, import App and its font
// stylesheets here and render <App /> instead of <HomePage />.
// The last published portfolio commit is git tag portfolio-archive-2026-12.

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HomePage />
  </StrictMode>
);
