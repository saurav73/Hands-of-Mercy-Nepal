import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import { useRoute } from './lib/router';

export default function App() {
  const route = useRoute();

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Hash routing owns the URL hash, so move focus by hand instead of
          letting href="#main-content" trigger a route change. */}
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>
      <Nav route={route} />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {route === 'gallery' ? <Gallery /> : <Home />}
      </main>
      <Footer />
    </div>
  );
}
