import React from 'react';
import { motion } from 'framer-motion';
import { certificationsData } from '../data/certifications';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
            07 / Certifications
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18181B] mt-2">
            Achievements &amp; Credentials
          </h2>
        </div>

        <div className="divide-y divide-[#E7E5E4] border-t border-b border-[#E7E5E4]">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-5">
                <h3 className="font-display text-lg font-semibold text-[#18181B]">
                  {cert.title}
                </h3>
                <div className="text-xs font-mono text-[#78716C] mt-0.5">
                  {cert.issuer}
                </div>
              </div>
              <div className="md:col-span-5 text-sm text-[#57534E]">
                {cert.description}
              </div>
              <div className="md:col-span-2 md:text-right">
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#EA580C]/10 border border-[#EA580C]/25 text-[11px] font-mono text-[#C2410C]">
                  {cert.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
