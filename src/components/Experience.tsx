import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ExternalLink, Cpu } from 'lucide-react';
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
  stickyTop: string;
  zIndex: number;
}

const cards: ExpCard[] = [
  {
    id: experienceData[0].id,
    header: 'RoyalsMarine — Aquaculture Platform',
    date: 'Nov 2026 – Present',
    location: 'Andhra Pradesh, India',
    linkLabel: 'royalsmarine-admin.vercel.app',
    linkUrl: 'https://royalsmarine-admin.vercel.app',
    summary:
      'Digitizing aquaculture operations through a centralized platform connecting 4 user roles (Admin, ASM, Agent, Dealer), 5 core KPIs (FCR, ABW, biomass, mortality, harvest), and GPS-based farm visualization.',
    tags: ['React', 'JavaScript', 'APIs', 'SQL', 'GPS'],
    logoUrl: 'https://royals-aqualab.pages.dev/logo.png',
    logoAlt: 'RoyalsMarine',
    stickyTop: 'top-20 sm:top-28',
    zIndex: 10,
  },
  {
    id: experienceData[1].id,
    header: 'RAG PDF Analyzer — Document Intelligence',
    date: '2026 – Present',
    location: 'Remote / Personal Project',
    linkLabel: 'github.com/bharadwajareddy07/RAG',
    linkUrl: 'https://github.com/bharadwajareddy07/RAG',
    summary:
      'Built an end-to-end Retrieval-Augmented Generation pipeline transforming uploaded PDFs into queryable knowledge with 500-token chunks, 200-token overlap, and 384-dim Qdrant cosine vector search.',
    tags: ['Python', 'FastAPI', 'LlamaIndex', 'Qdrant', 'Groq', 'Inngest'],
    logoUrl: '/rag-experience.jpg',
    logoAlt: 'RAG PDF Analyzer',
    stickyTop: 'top-24 sm:top-32',
    zIndex: 20,
  },
  {
    id: 'education-srkr',
    header: 'B.Tech CSIT — SRKR Engineering College',
    date: `CGPA ${educationData[0].cgpa} · Present`,
    location: 'Andhra Pradesh, India',
    linkLabel: 'srkrec.ac.in',
    linkUrl: 'https://www.srkrec.ac.in',
    summary:
      'Pursuing B.Tech in Computer Science and Information Technology with a 9.34/10 CGPA. Certified in LLM & RAG (Scaler), Python (LetsUpgrade), and React (LetsUpgrade).',
    tags: ['CSIT', '9.34 CGPA', 'Scaler', 'LetsUpgrade'],
    logoUrl: 'https://www.srkrec.ac.in/assets/images/logo/srkr-emblem.webp',
    logoAlt: 'SRKR Engineering College',
    stickyTop: 'top-28 sm:top-36',
    zIndex: 30,
  },
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-14 sm:py-24 bg-[#1a191d]">
      <div className="max-w-[740px] mx-auto px-4 sm:px-6">
        <h2 className="text-center font-sans font-semibold text-white tracking-[-0.02em] leading-[1.06] text-[2.3rem] sm:text-6xl mb-9 sm:mb-14">
          Professional
          <br />
          Experience
        </h2>

        {/* Scroll-stacking cards on both mobile and desktop */}
        <div className="space-y-10 md:space-y-16 pb-10">
          {cards.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx === 0 ? 0 : 0.05 }}
              style={{ zIndex: card.zIndex }}
              className={`sticky ${card.stickyTop} rounded-[8px] overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.45)] border border-white/[0.08]`}
            >
              {/* Purple Header Bar */}
              <div className="px-5 sm:px-6 py-3.5 bg-[#740cdc] text-white flex items-center justify-between gap-4">
                <span className="font-semibold text-sm sm:text-[15px] truncate">
                  {card.header}
                </span>
                <span className="hidden sm:inline font-sans font-semibold text-xs sm:text-[13px] opacity-95 shrink-0">
                  {card.date}
                </span>
              </div>

              {/* Dark-Violet Body Panel */}
              <div className="bg-[#241d41] px-4 py-4 sm:px-6 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
                <div className="space-y-3.5 max-w-[520px]">
                  <div className="sm:hidden font-mono text-[11px] text-[#8be9fd]">
                    {card.date}
                  </div>

                  {/* Meta row */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs text-[#d4d4d8]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#c084fc]" />
                      {card.location}
                    </span>
                    {card.linkUrl && card.linkLabel && (
                      <a
                        href={card.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-[#8be9fd] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#c084fc]" />
                        {card.linkLabel}
                      </a>
                    )}
                  </div>

                  <p className="text-[13px] sm:text-sm text-white/90 leading-[1.6]">
                    {card.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#2c3573] text-[11px] font-medium text-[#d8e2ff]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right-side Logo / Image */}
                <div className="shrink-0 flex items-center justify-center sm:pr-2">
                  {card.logoUrl ? (
                    card.logoUrl === '/rag-experience.jpg' ? (
                      <div className="w-28 h-20 sm:w-32 sm:h-24 rounded-xl overflow-hidden shadow-md border border-white/10 bg-[#475963]">
                        <img
                          src={card.logoUrl}
                          alt={card.logoAlt || ''}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-xl bg-white/95 p-1.5 sm:p-2 flex items-center justify-center shadow-md">
                        <img
                          src={card.logoUrl}
                          alt={card.logoAlt || ''}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )
                  ) : (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#740cdc]/30 border border-[#a855f7]/40 flex items-center justify-center">
                      <Cpu className="w-9 h-9 text-[#8be9fd]" strokeWidth={1.6} />
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
