import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ImpactSection from './components/ImpactSection';
import ServicesSection from './components/ServicesSection';
import ExperienceSection from './components/ExperienceSection';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import ReviewsSection from './components/ReviewsSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsappFloatingButton from './components/WhatsappFloatingButton';
import WhatsappContactPopup from './components/WhatsappContactPopup';

function App() {
  const [isWhatsappOpen, setIsWhatsappOpen] = useState(false);

  const openWhatsappPopup = () => {
    setIsWhatsappOpen(true);
  };

  const closeWhatsappPopup = () => {
    setIsWhatsappOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-dark-bg text-white-premium font-sans selection:bg-gold-main selection:text-dark-bg">
      {/* Header Layout */}
      <Header onOpenWhatsapp={openWhatsappPopup} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenWhatsapp={openWhatsappPopup} />

        {/* Brand Impact Statement */}
        <ImpactSection />

        {/* Services List (no price, stricts confirmados) */}
        <ServicesSection onOpenWhatsapp={openWhatsappPopup} />

        {/* LR Detailing Experience Section */}
        <ExperienceSection />

        {/* Dynamic Before and After Slider (Interativo) */}
        <BeforeAfterSlider />

        {/* Customer Reviews/Avaliações Section */}
        <ReviewsSection />

        {/* Final Conversion Section */}
        <FinalCTA onOpenWhatsapp={openWhatsappPopup} />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Global Interactive Whatsapp Popup & Floating Trigger */}
      <WhatsappFloatingButton onClick={openWhatsappPopup} isOpen={isWhatsappOpen} />
      <WhatsappContactPopup isOpen={isWhatsappOpen} onClose={closeWhatsappPopup} />
    </div>
  );
}

export default App;
