import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Cpu, CheckCircle2, Github, Calendar, MapPin, Users, Activity } from 'lucide-react';
import { experienceData } from '../data/experience';

const userRoles = ['Admin', 'ASM', 'Agent', 'Dealer'];
const aquaKpis = ['FCR', 'ABW', 'Biomass', 'Mortality', 'Harvest'];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070B14] overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#2F6BFF]/8 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1321] border border-[#1E293B] text-xs font-mono text-[#00D4FF] mb-3">
            <span>&lt;experience /&gt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC]">
            Experience
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-2xl">
            Building centralized operational platforms and end-to-end Retrieval-Augmented Generation systems.
          </p>
          <div className="w-12 h-1 bg-[#2F6BFF] rounded-full mt-4" />
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experienceData.map((exp, idx) => {
            const isRoyals = exp.id === 'royals-marine';
            const Icon = isRoyals ? Briefcase : Cpu;

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="rounded-3xl bg-[#0D1321] border border-[#1E293B] hover:border-[#2F6BFF]/45 transition-all p-6 sm:p-8 lg:p-10 shadow-2xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Main Details */}
                  <div className="lg:col-span-8 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#131B2E] border border-[#1E293B] flex items-center justify-center text-[#00D4FF] shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#2F6BFF]/15 border border-[#2F6BFF]/35 text-[10px] font-mono font-semibold text-[#00D4FF] uppercase tracking-wider mb-1.5">
                            {exp.type}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                            {exp.role}{' '}
                            <span className="text-[#64748B] font-normal">|</span>{' '}
                            <span className="text-[#38BDF8]">{exp.company}</span>
                          </h3>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070B14] border border-[#1E293B] text-xs font-mono text-[#94A3B8]">
                        <Calendar className="w-3.5 h-3.5 text-[#00D4FF]" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#1E293B]/80">
                      <div className="flex flex-wrap gap-2">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-[#070B14] border border-[#1E293B] text-xs font-mono text-[#F8FAFC]"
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
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#131B2E] border border-[#1E293B] hover:border-[#2F6BFF]/50 text-xs font-medium text-[#F8FAFC] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: Visual Metrics Summary */}
                  <div className="lg:col-span-4 rounded-2xl bg-[#070B14] border border-[#1E293B] p-5 space-y-4">
                    <div className="grid grid-cols-3 gap-2">
                      {exp.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl bg-[#0D1321] border border-[#1E293B] p-2.5 text-center"
                        >
                          <div className="text-sm sm:text-base font-bold font-mono text-[#00D4FF]">
                            {metric.value}
                          </div>
                          <div className="text-[10px] text-[#94A3B8] mt-0.5 leading-tight">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {isRoyals ? (
                      <div className="space-y-3 pt-1">
                        <div>
                          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#64748B] mb-1.5">
                            <Users className="w-3 h-3 text-[#00D4FF]" />
                            <span>4 Connected Roles</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {userRoles.map((role) => (
                              <span
                                key={role}
                                className="px-2 py-0.5 rounded bg-[#131B2E] border border-[#2F6BFF]/30 text-[11px] font-mono text-[#F8FAFC]"
                              >
                                {role}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[#64748B] mb-1.5">
                            <Activity className="w-3 h-3 text-[#00D4FF]" />
                            <span>5 Performance KPIs</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {aquaKpis.map((kpi) => (
                              <span
                                key={kpi}
                                className="px-2 py-0.5 rounded bg-[#0D1321] border border-[#1E293B] text-[11px] font-mono text-[#38BDF8]"
                              >
                                {kpi}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-[11px] font-mono text-[#94A3B8] pt-2 border-t border-[#1E293B]/70">
                          <MapPin className="w-3.5 h-3.5 text-[#00D4FF] shrink-0" />
                          <span>GPS-based farm visualization</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2.5 pt-1 text-xs font-mono">
                        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#0D1321] border border-[#1E293B]">
                          <span className="text-[#94A3B8]">Chunking</span>
                          <span className="text-[#F8FAFC]">500 / 200 overlap</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#0D1321] border border-[#1E293B]">
                          <span className="text-[#94A3B8]">Embeddings</span>
                          <span className="text-[#00D4FF]">384-dimensional</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#0D1321] border border-[#1E293B]">
                          <span className="text-[#94A3B8]">Vector Search</span>
                          <span className="text-[#38BDF8]">Qdrant Cosine</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
