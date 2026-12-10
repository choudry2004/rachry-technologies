import React from 'react';
import { prerender } from 'react-dom/static';
import { HelmetProvider } from 'react-helmet-async';
import { StaticRouter } from 'react-router-dom';

import App from '@/App.jsx';
import { routeComponents } from '@/config/routes.jsx';
// Static rendering waits for lazy route modules; the same tree hydrates in the browser.
export async function render(path) {
  const { prelude } = await prerender(
    <React.StrictMode>
      <HelmetProvider>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>,
  );
  return new Response(prelude).text();
}

export const routePaths = Object.keys(routeComponents);
