import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  const [activeId, setActiveId] = useState(experienceData[0].id);
  const exp = experienceData.find((e) => e.id === activeId) || experienceData[0];

  return (
    <section id="experience" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <span className="text-[11px] font-mono text-[#EA580C] tracking-wider uppercase">
              02 / Experience
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B] mt-0.5">
              Experience
            </h2>
          </div>

          {/* Compact Tab Switcher */}
          <div className="inline-flex p-1 rounded-full bg-[#F4F2EE] border border-[#E7E5E4] w-fit">
            {experienceData.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#FFFFFF] text-[#18181B] shadow-sm'
                      : 'text-[#57534E] hover:text-[#18181B]'
                  }`}
                >
                  {item.id === 'royals-marine' ? 'RoyalsMarine' : 'RAG PDF Analyzer'}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="bento-card p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6"
          >
            <div className="lg:col-span-4 space-y-2">
              <div className="text-[11px] font-mono text-[#78716C]">{exp.period}</div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#18181B] leading-snug">
                {exp.role}
              </h3>
              <div className="text-xs font-medium text-[#C2410C]">{exp.company}</div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.metrics.map((m) => (
                  <span
                    key={m.label}
                    className="px-2 py-0.5 rounded bg-[#F4F2EE] border border-[#E7E5E4] text-[10px] font-mono"
                  >
                    <span className="text-[#18181B] font-semibold">{m.value}</span>{' '}
                    <span className="text-[#78716C]">{m.label}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E7E5E4]">
                <div className="flex flex-wrap gap-1">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[#FAF9F6] border border-[#E7E5E4] text-[10px] font-mono text-[#44403C]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.githubUrl && (
                  <a
                    href={exp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-xs font-mono text-[#18181B] hover:text-[#C2410C]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
};
