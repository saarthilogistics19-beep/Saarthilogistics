import { useEffect, useState } from 'react';
import { trackContactClicks } from './analytics.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Industries from './components/Industries.jsx';
import Approach from './components/Approach.jsx';
import Testimonials from './components/Testimonials.jsx';
import Commitment from './components/Commitment.jsx';
import QuoteForm from './components/QuoteForm.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

export default function App() {
  // Vehicle category chosen from Services / Industries, pre-fills the quote form.
  const [vehicle, setVehicle] = useState('');

  useEffect(() => trackContactClicks(), []);

  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <About />
        <Services onPickVehicle={setVehicle} />
        <WhyChooseUs />
        <Industries onPickVehicle={setVehicle} />
        <Approach />
        <Testimonials />
        <Commitment />
        <QuoteForm vehicle={vehicle} setVehicle={setVehicle} />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
