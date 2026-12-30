import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Cpu, CheckCircle2, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/skills';

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Layout,
  Cpu,
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070B14] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1321] border border-[#1E293B] text-xs font-mono text-[#00D4FF] mb-3">
            <span>&lt;technical skills /&gt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Technical Skills
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-xl">
            Languages, RAG workflows, frameworks, and tools powering my production and personal projects.
          </p>
          <div className="w-12 h-1 bg-[#2F6BFF] rounded-full mt-4" />
        </motion.div>

        {/* 3 Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
                className="rounded-3xl bg-[#0D1321] border border-[#1E293B] hover:border-[#2F6BFF]/45 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between group shadow-xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#2F6BFF]/10 rounded-full blur-2xl group-hover:bg-[#00D4FF]/15 transition-all pointer-events-none" />

                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#131B2E] border border-[#1E293B] flex items-center justify-center text-[#00D4FF] group-hover:border-[#2F6BFF]/60 transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#F8FAFC]">
                        {category.title}
                      </h3>
                      <span className="text-[11px] font-mono text-[#64748B]">
                        {category.skills.length} skills
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#94A3B8] mb-5 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="space-y-2.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded-xl bg-[#070B14]/90 border border-[#1E293B]/80 p-3 hover:border-[#2F6BFF]/40 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] shrink-0" />
                            <span className="text-xs font-semibold text-[#F8FAFC] truncate">
                              {skill.name}
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-[#64748B] px-2 py-0.5 rounded bg-[#131B2E] border border-[#1E293B] shrink-0">
                            {skill.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#94A3B8] mt-1 pl-3.5 leading-normal">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#1E293B]/60 flex items-center justify-between text-[11px] text-[#64748B] font-mono">
                  <span className="flex items-center gap-1 text-[#00D4FF]">
                    <Sparkles className="w-3 h-3" />
                    resume verified
                  </span>
                  <span className="text-emerald-400/90 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    hands-on
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
