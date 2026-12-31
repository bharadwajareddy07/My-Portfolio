import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Expertise } from './components/Expertise';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Scroll3DSection, ScrollProgressBar } from './components/Scroll3D';
import { MagneticCursor } from './components/MagneticCursor';
import { ScrollToTop } from './components/ScrollToTop';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-white selection:bg-[#7c5cff]/35 selection:text-[#8be9fd]">
        <MagneticCursor />
        <ScrollProgressBar />
        <Navbar />
        <main>
          <Hero />
          <Scroll3DSection>
            <Expertise />
          </Scroll3DSection>
          <Scroll3DSection>
            <Projects />
          </Scroll3DSection>
          <Scroll3DSection>
            <Experience />
          </Scroll3DSection>
          <Scroll3DSection>
            <Contact />
          </Scroll3DSection>
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
};

export default App;
