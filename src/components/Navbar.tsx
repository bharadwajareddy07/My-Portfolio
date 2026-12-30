import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { ResumeModal } from './ResumeModal';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'RAG', href: '#rag' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
      const sections = ['home', ...navItems.map((i) => i.href.slice(1))];
      const y = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && y >= el.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E4]'
            : 'bg-[#FAF9F6]/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="section-container h-14 sm:h-16 flex items-center justify-between gap-2">
          {/* Monogram */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 shrink-0"
          >
            <span className="font-mono font-semibold text-sm tracking-tight text-[#18181B]">
              VSB<span className="text-[#EA580C]">.</span>
            </span>
            <span className="hidden sm:inline text-xs text-[#78716C] font-mono">
              / bharadwaja reddy
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-[#18181B]'
                      : 'text-[#57534E] hover:text-[#18181B]'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsResumeModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#18181B] hover:bg-[#292524] text-[#FAF9F6] text-xs font-semibold transition-colors cursor-pointer min-h-[34px]"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-[#E7E5E4] text-[#57534E] hover:text-[#18181B] min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav className="lg:hidden bg-[#FAF9F6] border-b border-[#E7E5E4] px-4 py-2 divide-y divide-[#E7E5E4]/60">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`block py-3 text-sm font-medium transition-colors ${
                  activeSection === item.href.slice(1)
                    ? 'text-[#EA580C]'
                    : 'text-[#57534E] hover:text-[#18181B]'
                }`}
              >
                {item.name}
              </a>
            ))}
          </nav>
        )}
      </header>

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </>
  );
};
