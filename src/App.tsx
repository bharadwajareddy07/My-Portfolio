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
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B] selection:bg-[#EA580C]/25 selection:text-[#9A3412]">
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
