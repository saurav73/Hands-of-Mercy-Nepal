import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import { useRoute } from './lib/router';

export default function App() {
  const route = useRoute();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav route={route} />
      <main>{route === 'gallery' ? <Gallery /> : <Home />}</main>
      <Footer />
    </div>
  );
}
