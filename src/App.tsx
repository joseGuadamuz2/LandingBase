import { useNavScroll } from './hooks/useNavScroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Included from './components/Included';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';
import './index.css';

function App() {
  useNavScroll();

  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Included />
      <Contact />
      <Footer />
      <WhatsAppBtn />
    </>
  );
}

export default App;
