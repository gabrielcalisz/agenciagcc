import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import AdditionalServices from './components/AdditionalServices';
import HowItWorks from './components/HowItWorks';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import NotificationSystem from './components/NotificationSystem';

function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      <NotificationSystem />
      <Navbar />
      <Hero />
      <Benefits />
      <AdditionalServices />
      <HowItWorks />
      <Portfolio />
      <Pricing />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
