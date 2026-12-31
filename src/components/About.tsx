import React from 'react';
import { motion } from 'framer-motion';

const focusAreas = [
  'Software Engineering',
  'Full-Stack Web',
  'RAG & LLM Workflows',
  'FastAPI & Node.js',
  'SQL & Data',
  'Automation',
];

export const About: React.FC = () => {
  return (
    <section id="about" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          {/* Header + Portrait (side-by-side on mobile for minimal height) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-start gap-5">
            <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-48 lg:h-48 rounded-2xl overflow-hidden border border-[#E7E5E4] bg-[#FFFFFF] shrink-0">
              <img
                src="/profile.jpg"
                alt="Vanukuri Sai Bharadwaja Reddy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:order-first">
              <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
                01 / About
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#18181B] mt-1">
                Profile
              </h2>
              <p className="lg:hidden text-xs font-mono text-[#78716C] mt-1">
                B.Tech CSIT &bull; 9.34 CGPA
              </p>
            </div>
          </div>

          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-8 space-y-4 sm:space-y-6"
          >
            <p className="text-lg sm:text-xl lg:text-2xl text-[#18181B] leading-relaxed tracking-tight">
              B.Tech CSIT undergraduate (<span className="text-[#C2410C] font-medium">GPA 9.34/10</span>) focused on practical software development using Python, JavaScript, React, APIs, and SQL.
            </p>

            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Currently developing <span className="text-[#18181B] font-medium">RoyalsMarine</span>, an aquaculture operations platform digitizing farm workflows across 4 user roles and 5 KPIs with GPS-based farm visualization. Also building document intelligence pipelines with FastAPI, LlamaIndex, Qdrant, Groq, and Inngest.
            </p>

            <div className="pt-3 border-t border-[#E7E5E4]">
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E7E5E4] text-[11px] sm:text-xs font-mono text-[#292524]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
