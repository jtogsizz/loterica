import Header from './components/Header';
import Hero from './components/Hero';
import OfficialPoolSection from './components/OfficialPoolSection';
import GamesSection from './components/GamesSection';
import FeaturedGames from './components/FeaturedGames';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import LocationSection from './components/LocationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <OfficialPoolSection />
        <LocationSection />
        <GamesSection />
        <ServicesSection />
        <FeaturedGames />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
