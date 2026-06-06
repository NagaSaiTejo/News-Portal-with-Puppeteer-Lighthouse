import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// ArticlesPage is the LCP page — eager-loaded to prevent CLS from Suspense fallback
// Detail and Search are lazy-loaded (they are navigated to, not the landing page)
import ArticlesPage from './pages/ArticlesPage';
const ArticleDetailPage = lazy(() => import('./pages/ArticleDetailPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));

function LoadingFallback() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        color: '#94a3b8',
        fontSize: '1rem',
      }}
      aria-busy="true"
      aria-label="Loading page content"
    >
      Loading…
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <a
          href="#main-content"
          style={{
            position: 'absolute',
            left: '-9999px',
            top: '0',
            zIndex: '9999',
            padding: '8px 16px',
            background: '#38bdf8',
            color: '#0f172a',
            fontWeight: 700,
          }}
          onFocus={(e) => { e.target.style.left = '0'; }}
          onBlur={(e) => { e.target.style.left = '-9999px'; }}
        >
          Skip to main content
        </a>

        <Navbar />

        {/* min-height: 100vh pushes footer below viewport — invisible shift = zero CLS */}
        <div style={{ flex: 1, minHeight: '100vh' }}>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Navigate to="/articles" replace />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/article/:id" element={<ArticleDetailPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="*" element={<Navigate to="/articles" replace />} />
            </Routes>
          </Suspense>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
