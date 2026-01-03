import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Location from './components/Location';
import Footer from './components/Footer';
import CategoryShowcase from './components/CategoryShowcase';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <CategoryShowcase />
      <Benefits />
      <Location />
      <Footer />
    </div>
  )
}

export default App;
