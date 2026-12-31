import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ResumeModal } from './ResumeModal';

const navItems = [
  { num: '01', label: '// home', href: '#home' },
  { num: '02', label: '// expertise', href: '#expertise' },
  { num: '03', label: '// work', href: '#work' },
  { num: '04', label: '// experience', href: '#experience' },
  { num: '05', label: '// contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#0d0d0d]/75 backdrop-blur-xl border-b border-white/[0.06] py-3.5'
            : 'bg-transparent py-5 sm:py-7'
        }`}
      >
        <div className="section-container flex items-center justify-between gap-4">
          {/* Brand Logo: cyan + purple underscore */}
          <a
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
            className="text-xl sm:text-2xl font-semibold tracking-wide text-[#8be9fd] shrink-0"
          >
            Bharadwaj<span className="text-[#7c5cff]">_</span>
          </a>

          {/* Desktop Numbered Monospace Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-10 font-mono">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="group flex flex-col items-end leading-tight"
              >
                <span className="text-[10px] text-[#9ca3af] group-hover:text-[#8be9fd] transition-colors">
                  {item.num}
                </span>
                <span className="text-sm lg:text-[15px] text-[#f7f5f5] group-hover:text-[#44b4ec] transition-colors">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="font-mono text-xs px-3.5 py-1.5 rounded-full border border-white/20 text-[#f7f5f5] hover:border-[#8be9fd] hover:text-[#8be9fd] transition-colors cursor-pointer"
            >
              resume()
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg bg-white/[0.07] border border-white/20 text-white"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav className="md:hidden mt-3 bg-[#0d0d0d]/95 backdrop-blur-xl border-b border-white/10 px-6 py-5">
            <ul className="flex flex-col items-center gap-4 font-mono">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    className="flex items-center gap-2 text-base text-[#f8f5f5] hover:text-[#8be9fd] transition-colors"
                  >
                    <span className="text-[11px] text-[#7c5cff]">{item.num}</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};
