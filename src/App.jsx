import { lazy } from 'react';
import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import Layout from '@/components/layout/PageShell.jsx';
import ScrollToTop from '@/components/layout/ScrollToTop.jsx';
import { routeComponents } from '@/config/routes.jsx';
import { interfaceCopy } from '@/data/interface.js';
import NotFound from '@/pages/notFound/NotFound.jsx';

const Styleguide = import.meta.env.DEV
  ? lazy(() => import('@/pages/styleguide/Styleguide.jsx'))
  : null;
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          {Object.entries(routeComponents).map(([path, Page]) => (
            <Route
              key={path}
              path={path}
              element={
                <Suspense
                  fallback={
                    <div role="status" className="min-h-screen px-6 pt-40 text-muted">
                      {interfaceCopy.loading}
                    </div>
                  }
                >
                  <Page />
                </Suspense>
              }
            />
          ))}
          {Styleguide && (
            <Route
              path="/styleguide"
              element={
                <Suspense>
                  <Styleguide />
                </Suspense>
              }
            />
          )}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
