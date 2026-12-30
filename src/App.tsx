import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { RAGSection } from './components/RAGSection';
import { GitHubSection } from './components/GitHub';
import { ResumeBar } from './components/ResumeBar';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Scroll3DSection, ScrollProgressBar } from './components/Scroll3D';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] selection:bg-[#EA580C]/15 selection:text-[#9A3412]">
        <ScrollProgressBar />
        <Navbar />
        <main>
          <Hero />
          <Scroll3DSection>
            <About />
          </Scroll3DSection>
          <Scroll3DSection>
            <Experience />
          </Scroll3DSection>
          <Scroll3DSection>
            <Projects />
          </Scroll3DSection>
          <Scroll3DSection>
            <Skills />
          </Scroll3DSection>
          <Scroll3DSection>
            <Education />
          </Scroll3DSection>
          <Scroll3DSection>
            <RAGSection />
          </Scroll3DSection>
          <Scroll3DSection>
            <GitHubSection />
          </Scroll3DSection>
          <Scroll3DSection>
            <ResumeBar />
          </Scroll3DSection>
          <Scroll3DSection>
            <Contact />
          </Scroll3DSection>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
