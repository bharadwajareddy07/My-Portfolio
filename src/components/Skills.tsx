import React from 'react';
import { skillCategories } from '../data/skills';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="mb-5">
          <span className="text-[11px] font-mono text-[#EA580C] tracking-wider uppercase">
            04 / Skills
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#18181B] mt-0.5">
            Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {skillCategories.map((category) => (
            <div key={category.id} className="bento-card p-4 sm:p-5 space-y-3">
              <h3 className="font-display text-sm sm:text-base font-semibold text-[#18181B]">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-2.5 py-1 rounded-full bg-[#F4F2EE] border border-[#E7E5E4] text-xs font-mono text-[#292524]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
