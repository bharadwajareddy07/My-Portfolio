import React from 'react';
import { motion } from 'framer-motion';

const focusAreas = [
  'Software Engineering',
  'Full-Stack Web Apps',
  'RAG & LLM Workflows',
  'FastAPI & Node.js',
  'SQL & Data Systems',
  'Workflow Automation',
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#FAF9F6] border-b border-[#E7E5E4]/80">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Section Label */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
                01 / About
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] mt-2">
                Profile
              </h2>
            </div>

            {/* Clean Square Portrait */}
            <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border border-[#E7E5E4] bg-[#FFFFFF]">
              <img
                src="/profile.jpg"
                alt="Vanukuri Sai Bharadwaja Reddy"
                className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </div>

          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 space-y-6"
          >
            <p className="text-xl sm:text-2xl text-[#18181B] leading-relaxed font-normal tracking-tight">
              B.Tech CSIT undergraduate (<span className="text-[#C2410C]">GPA 9.34/10</span>) focused on practical software development—building web applications with Python, JavaScript, React, APIs, and SQL.
            </p>

            <p className="text-base text-[#57534E] leading-relaxed">
              Currently serving as a Software Developer at <span className="text-[#18181B]">RoyalsMarine</span>, digitizing aquaculture operations across 4 user roles and 5 key performance indicators with GPS-based farm visualization. I also engineer document intelligence pipelines using FastAPI, LlamaIndex, Qdrant, Groq, and Inngest, and I am actively seeking Software Engineering, RAG, and Full-Stack internship opportunities.
            </p>

            <div className="pt-4 border-t border-[#E7E5E4]">
              <div className="text-xs font-mono text-[#78716C] uppercase tracking-wider mb-3">
                Core Interests
              </div>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E7E5E4] text-xs font-mono text-[#292524]"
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
