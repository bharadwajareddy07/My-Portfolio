import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MapPin, ExternalLink, Cpu } from 'lucide-react';
import { experienceData } from '../data/experience';
import { educationData } from '../data/education';

interface ExpCard {
  id: string;
  header: string;
  date: string;
  location: string;
  linkLabel?: string;
  linkUrl?: string;
  summary: string;
  tags: string[];
  logoUrl?: string;
  logoAlt?: string;
}

const tabs: ExpCard[] = [
  {
    id: experienceData[0].id,
    header: 'RoyalsMarine — Aquaculture Platform',
    date: 'Nov 2026 – Present',
    location: 'Andhra Pradesh, India',
    linkLabel: 'royals-aqualab.pages.dev',
    linkUrl: 'https://royals-aqualab.pages.dev',
    summary:
      'Digitizing aquaculture operations through a centralized platform connecting 4 user roles (Admin, ASM, Agent, Dealer), 5 core KPIs (FCR, ABW, biomass, mortality, harvest), and GPS-based farm visualization.',
    tags: ['React', 'JavaScript', 'APIs', 'SQL', 'GPS'],
    logoUrl: 'https://royals-aqualab.pages.dev/logo.png',
    logoAlt: 'RoyalsMarine',
  },
  {
    id: experienceData[1].id,
    header: 'RAG PDF Analyzer @ Document Intelligence',
    date: '2026',
    location: 'Remote / Personal Project',
    linkLabel: 'github.com/bharadwajareddy07/RAG',
    linkUrl: 'https://github.com/bharadwajareddy07/RAG',
    summary:
      'Built an end-to-end Retrieval-Augmented Generation pipeline transforming uploaded PDFs into queryable knowledge with 500-token chunks, 200-token overlap, and 384-dim Qdrant cosine vector search.',
    tags: ['Python', 'FastAPI', 'LlamaIndex', 'Qdrant', 'Groq', 'Inngest'],
  },
  {
    id: 'education-srkr',
    header: 'B.Tech CSIT @ SRKR Engineering College',
    date: `CGPA ${educationData[0].cgpa}`,
    location: 'Andhra Pradesh, India',
    linkLabel: 'srkrec.ac.in',
    linkUrl: 'https://www.srkrec.ac.in',
    summary:
      'Pursuing B.Tech in Computer Science and Information Technology with a 9.34/10 CGPA. Certified in LLM & RAG (Scaler), Python (LetsUpgrade), and React (LetsUpgrade).',
    tags: ['CSIT', '9.34 CGPA', 'Scaler', 'LetsUpgrade'],
    logoUrl: 'https://www.srkrec.ac.in/assets/images/logo/srkr-emblem.webp',
    logoAlt: 'SRKR Engineering College',
  },
];

export const Experience: React.FC = () => {
  const [openId, setOpenId] = useState<string>(tabs[0].id);

  return (
    <section id="experience" className="py-20 sm:py-24 bg-[#1a191d]">
      <div className="max-w-[740px] mx-auto px-4 sm:px-6">
        <h2 className="text-center font-sans font-semibold text-white tracking-[-0.02em] leading-[1.06] text-4xl sm:text-6xl mb-10 sm:mb-12">
          Professional
          <br />
          Experience
        </h2>

        <div className="space-y-3.5">
          {tabs.map((tab) => {
            const isOpen = openId === tab.id;
            return (
              <div key={tab.id}>
                {/* Separate Rounded Header Bar matching screenshot */}
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : tab.id)}
                  className={`w-full px-5 sm:px-6 py-3.5 rounded-[6px] flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                    isOpen
                      ? 'bg-[#740cdc] text-white'
                      : 'bg-[#490d82] text-white/95 hover:bg-[#5c12a3]'
                  }`}
                >
                  <span className="font-semibold text-sm sm:text-[15px] truncate">
                    {tab.header}
                  </span>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden sm:inline font-sans font-semibold text-xs sm:text-[13px] opacity-95">
                      {tab.date}
                    </span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-white/90" />
                    ) : (
                      <Plus className="w-4 h-4 text-white/90" />
                    )}
                  </div>
                </button>

                {/* Separate Expanded Dark-Violet Body Card */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 rounded-[6px] bg-[#241d41] px-5 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                        <div className="space-y-3.5 max-w-[520px]">
                          {/* Meta row: location + link */}
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-[#d4d4d8]">
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-[#c084fc]" />
                              {tab.location}
                            </span>
                            {tab.linkUrl && tab.linkLabel && (
                              <a
                                href={tab.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 hover:text-[#8be9fd] transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5 text-[#c084fc]" />
                                {tab.linkLabel}
                              </a>
                            )}
                          </div>

                          {/* Compact summary paragraph */}
                          <p className="text-[13px] sm:text-sm text-white/90 leading-[1.6]">
                            {tab.summary}
                          </p>

                          {/* Pill tags */}
                          <div className="flex flex-wrap gap-2 pt-0.5">
                            {tab.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 rounded-full bg-[#2c3573] text-[11px] font-medium text-[#d8e2ff]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Right-side Logo */}
                        <div className="shrink-0 flex items-center justify-center sm:pr-2">
                          {tab.logoUrl ? (
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white/95 p-2 flex items-center justify-center shadow-md">
                              <img
                                src={tab.logoUrl}
                                alt={tab.logoAlt || ''}
                                className="w-full h-full object-contain"
                              />
                            </div>
                          ) : (
                            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#740cdc]/30 border border-[#a855f7]/40 flex items-center justify-center">
                              <Cpu className="w-9 h-9 text-[#8be9fd]" strokeWidth={1.6} />
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
