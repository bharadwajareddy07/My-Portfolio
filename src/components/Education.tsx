import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '../data/education';

export const Education: React.FC = () => {
  const edu = educationData[0];

  return (
    <section id="education" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
            06 / Education
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18181B] mt-2">
            Academic Background
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="bento-card p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-8 space-y-3">
            <div className="text-xs font-mono text-[#78716C]">{edu.location}</div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B]">
              {edu.degree}
            </h3>
            <p className="text-base text-[#57534E]">{edu.institution}</p>

            <div className="flex flex-wrap gap-2 pt-3">
              {edu.relevantFocus.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 rounded-full bg-[#F4F2EE] border border-[#E7E5E4] text-xs font-mono text-[#44403C]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 lg:text-right space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
              Cumulative GPA
            </div>
            <div className="font-display text-4xl sm:text-5xl font-bold text-[#C2410C]">
              {edu.cgpa}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
