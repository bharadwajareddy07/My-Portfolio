import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, CheckCircle2, Award } from 'lucide-react';
import { educationData } from '../data/education';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070B14] overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1321] border border-[#1E293B] text-xs font-mono text-[#00D4FF] mb-3">
            <span>&lt;education /&gt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Education
          </h2>
          <div className="w-12 h-1 bg-[#2F6BFF] rounded-full mt-4" />
        </motion.div>

        {educationData.map((edu) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="max-w-4xl mx-auto rounded-3xl bg-[#0D1321] border border-[#1E293B] hover:border-[#2F6BFF]/45 transition-colors p-6 sm:p-10 shadow-2xl"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-[#1E293B]/80">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#131B2E] border border-[#1E293B] flex items-center justify-center text-[#00D4FF] shrink-0">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-[#38BDF8] mt-1">
                    {edu.institution}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-[#94A3B8] mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#00D4FF]" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#070B14] border border-[#2F6BFF]/40 px-5 py-3 text-center shrink-0">
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
                  <Award className="w-3 h-3 text-[#00D4FF]" />
                  <span>CGPA</span>
                </div>
                <div className="text-2xl font-extrabold font-mono text-[#00D4FF] mt-0.5">
                  {edu.cgpa}
                </div>
              </div>
            </div>

            <div className="pt-6 space-y-5">
              <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                {edu.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {edu.relevantFocus.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 rounded-lg bg-[#070B14] border border-[#1E293B] text-xs font-mono text-[#F8FAFC]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
