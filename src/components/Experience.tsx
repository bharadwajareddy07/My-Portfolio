import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#FAF9F6] border-b border-[#E7E5E4]/80">
      <div className="section-container">
        <div className="mb-14">
          <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
            02 / Experience
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] mt-2">
            Work &amp; Engineering
          </h2>
        </div>

        <div className="divide-y divide-[#E7E5E4] border-t border-b border-[#E7E5E4]">
          {experienceData.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left meta */}
              <div className="lg:col-span-4 space-y-2">
                <div className="text-xs font-mono text-[#78716C]">{exp.period}</div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#18181B]">
                  {exp.role}
                </h3>
                <div className="text-sm font-medium text-[#C2410C]">
                  {exp.company}
                </div>
                <div className="flex flex-wrap gap-2 pt-3">
                  {exp.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] border border-[#E7E5E4] text-[11px] font-mono"
                    >
                      <span className="text-[#18181B] font-semibold">{m.value}</span>{' '}
                      <span className="text-[#78716C]">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right details */}
              <div className="lg:col-span-8 space-y-5">
                <ul className="space-y-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#E7E5E4] text-xs font-mono text-[#44403C]"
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
