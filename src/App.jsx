import Hero from "./components/Hero";
import ContactCards from "./components/ContactCards";
import ContactForm from "./components/ContactForm";
import Testimonials from "./components/Testimonials";
import MapSection from "./components/MapSection";
import FooterCTA from "./components/FooterCTA";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

function App() {
  return (
    <div className="font-sans">
      <Hero />
      <ContactCards />
      <ContactForm />
      <Testimonials />
      <MapSection />
      <FooterCTA />
       <FloatingWhatsApp />
    </div>
  );
}

export default App;