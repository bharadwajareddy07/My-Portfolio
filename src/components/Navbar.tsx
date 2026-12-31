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
    const onScroll = () => setScrolled(window.scrollY > 30);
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
            ? 'bg-[#0b1116]/85 backdrop-blur-xl border-b border-white/[0.06] py-3.5'
            : 'bg-transparent py-6 sm:py-7'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand mark matching TamalSen._ */}
          <a
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
            className="font-mono text-xl sm:text-[1.45rem] font-semibold tracking-tight shrink-0"
          >
            <span className="text-[#66d9ed]">Bharadwaj</span>
            <span className="text-white">.</span>
            <span className="text-[#9b51e0]">_</span>
          </a>

          {/* Exact centered 01 // home ... 05 // contact nav */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-11 font-mono absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="group flex flex-col items-end leading-none"
              >
                <span className="text-[11px] text-white/70 group-hover:text-[#66d9ed] transition-colors mb-1">
                  {item.num}
                </span>
                <span className="text-[15.5px] lg:text-[17px] text-white group-hover:text-[#66d9ed] transition-colors whitespace-nowrap">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          {/* Right slot: minimal resume trigger on desktop + hamburger on mobile */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex font-mono text-[11px] px-3 py-1 rounded border border-white/20 text-white/80 hover:text-white hover:border-[#66d9ed] transition-colors cursor-pointer"
            >
              resume
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg bg-white/[0.06] border border-white/20 text-white"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav className="md:hidden mt-3 bg-[#0b1116]/95 backdrop-blur-xl border-b border-white/10 px-6 py-5 space-y-4">
            <div className="flex flex-col items-center gap-4 font-mono">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  className="flex items-center gap-2 text-base text-white hover:text-[#66d9ed] transition-colors"
                >
                  <span className="text-[11px] text-[#9b51e0]">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setResumeOpen(true);
                }}
                className="mt-1 px-4 py-1.5 rounded border border-white/25 text-xs text-[#66d9ed]"
              >
                resume
              </button>
            </div>
          </nav>
        )}
      </header>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};
