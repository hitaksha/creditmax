import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';
import App from './App';
import { loadRoute } from './routes';
import './index.css';

const root = document.getElementById('root')!;

function application(initialRoute?: Awaited<ReturnType<typeof loadRoute>>) {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <App initialRoute={initialRoute} />
    </BrowserRouter>
  );
}

if (root.hasChildNodes()) {
  loadRoute(window.location.pathname)
    .then(route => hydrateRoot(root, application(route)))
    .catch(() => createRoot(root).render(application()));
} else {
  createRoot(root).render(application());
}
