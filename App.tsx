import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Audience from './components/Audience';
import Marquee from './components/Marquee';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-vexor-black text-white selection:bg-vexor-purple selection:text-white min-h-screen">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-vexor-purple origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Audience />
        
        {/* Spacer for aesthetics */}
        <div className="h-24 bg-gradient-to-b from-[#050507] to-[#030303]"></div>
        
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
