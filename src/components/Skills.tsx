import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="mb-8 sm:mb-8 sm:mb-10">
          <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
            04 / Skills
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18181B] mt-2">
            Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bento-card p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono text-[#78716C]">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-mono text-[#C2410C]">
                    {category.skills.length} items
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-[#18181B] mb-2">
                  {category.title}
                </h3>
                <p className="text-xs text-[#78716C] leading-relaxed mb-6">
                  {category.description}
                </p>

                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="pb-3 border-b border-[#E7E5E4]/70 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#18181B]">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono text-[#78716C]">
                          {skill.tag}
                        </span>
                      </div>
                      <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
