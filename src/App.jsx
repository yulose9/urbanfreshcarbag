import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CategoryShowcase from './components/CategoryShowcase';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <CategoryShowcase />
      <Benefits />
      <Location />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App;
