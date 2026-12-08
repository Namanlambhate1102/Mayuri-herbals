import { useCallback, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Signature from './components/Signature';
import Story from './components/Story';
import Marquee from './components/Marquee';
import Ingredients from './components/Ingredients';
import Shop from './components/Shop';
import Testimonials from './components/Testimonials';
import Journal from './components/Journal';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAdd = useCallback(() => {
    setCartCount((c) => c + 1);
  }, []);

  return (
    <div className="min-h-screen">
      <Header cartCount={cartCount} />
      <main>
        <Hero />
        <Signature onAdd={handleAdd} />
        <Story />
        <Marquee />
        <Ingredients />
        <Shop onAdd={handleAdd} />
        <Testimonials />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
