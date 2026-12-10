import './styles/global.css';

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';

import App from '@/App.jsx';
import { enableAnalytics, MEASUREMENT_ID } from '@/lib/analytics.js';

// Initialize once outside React StrictMode; never runs during prerender.
enableAnalytics(MEASUREMENT_ID);

const container = document.getElementById('root');
const application = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);
if (container.hasChildNodes()) hydrateRoot(container, application);
else createRoot(container).render(application);
