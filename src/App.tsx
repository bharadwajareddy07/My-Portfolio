import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { RAGSection } from './components/RAGSection';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { GitHubSection } from './components/GitHub';
import { ResumeCTA } from './components/ResumeCTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#070B14] text-[#F8FAFC] selection:bg-[#2F6BFF]/30 selection:text-[#00D4FF]">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <RAGSection />
        <Education />
        <Certifications />
        <GitHubSection />
        <ResumeCTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
