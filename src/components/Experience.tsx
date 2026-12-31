import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { experienceData } from '../data/experience';
import { educationData } from '../data/education';
import { certificationsData } from '../data/certifications';

interface AccordionItem {
  id: string;
  header: string;
  date: string;
  bullets: string[];
  tags: string[];
  githubUrl?: string;
}

const tabs: AccordionItem[] = [
  ...experienceData.map((exp) => ({
    id: exp.id,
    header: `${exp.role} @ ${exp.company}`,
    date: exp.period,
    bullets: exp.highlights,
    tags: exp.techStack,
    githubUrl: exp.githubUrl,
  })),
  {
    id: 'education-certs',
    header: 'B.Tech CSIT @ SRKR Engineering College',
    date: `CGPA ${educationData[0].cgpa}`,
    bullets: [
      `${educationData[0].degree} — ${educationData[0].location}`,
      ...certificationsData.map((c) => `Certification: ${c.title} – ${c.issuer}`),
    ],
    tags: ['CSIT', 'CGPA 9.34', 'Scaler', 'LetsUpgrade'],
  },
];

export const Experience: React.FC = () => {
  const [openId, setOpenId] = useState<string>(tabs[0].id);

  return (
    <section id="experience" className="section-spacing">
      <div className="section-container max-w-4xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Professional Experience
          </h2>
        </div>

        <div className="space-y-3">
          {tabs.map((tab) => {
            const isOpen = openId === tab.id;
            return (
              <div
                key={tab.id}
                className="rounded-xl overflow-hidden border border-white/10 bg-[#141418]/80"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : tab.id)}
                  className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                    isOpen
                      ? 'bg-[#7c5cff] text-white'
                      : 'bg-[#1a1a22] text-[#e4e4e7] hover:bg-[#22222c]'
                  }`}
                >
                  <span className="font-semibold text-sm sm:text-base truncate">
                    {tab.header}
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline font-mono text-xs opacity-90">
                      {tab.date}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 py-5 bg-[#201936]/70 space-y-4">
                        <div className="sm:hidden font-mono text-[11px] text-[#8be9fd]">
                          {tab.date}
                        </div>

                        <ul className="space-y-2 text-sm text-[#e4e4e7] leading-relaxed">
                          {tab.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2.5">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8be9fd] shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="flex flex-wrap gap-2">
                            {tab.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 rounded-full bg-[#2c2550] border border-white/10 font-mono text-[11px] text-[#c4b5fd]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {tab.githubUrl && (
                            <a
                              href={tab.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-xs text-[#8be9fd] hover:underline"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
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
