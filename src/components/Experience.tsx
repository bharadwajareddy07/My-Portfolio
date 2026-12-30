import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="mb-8 sm:mb-12">
          <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
            02 / Experience
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18181B] mt-1.5">
            Work &amp; Engineering
          </h2>
        </div>

        <div className="divide-y divide-[#E7E5E4] border-t border-b border-[#E7E5E4]">
          {experienceData.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="py-7 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8"
            >
              {/* Left meta */}
              <div className="lg:col-span-4 space-y-1.5">
                <div className="text-[11px] sm:text-xs font-mono text-[#78716C]">{exp.period}</div>
                <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-[#18181B]">
                  {exp.role}
                </h3>
                <div className="text-sm font-medium text-[#C2410C]">
                  {exp.company}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-[#FFFFFF] border border-[#E7E5E4] text-[10px] sm:text-[11px] font-mono"
                    >
                      <span className="text-[#18181B] font-semibold">{m.value}</span>{' '}
                      <span className="text-[#78716C]">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right details */}
              <div className="lg:col-span-8 space-y-4">
                <ul className="space-y-2.5 text-sm text-[#57534E] leading-relaxed">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#FFFFFF] border border-[#E7E5E4] text-[11px] font-mono text-[#44403C]"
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
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#18181B] hover:text-[#C2410C] transition-colors"
                    >
                      <span>Source Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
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
