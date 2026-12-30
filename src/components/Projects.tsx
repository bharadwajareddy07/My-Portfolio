import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { projectsData, type ProjectDetail } from '../data/projects';

const categories = ['All', 'Web Application', 'Client Project', 'Automation', 'Portfolio'] as const;

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
              03 / Projects
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18181B] mt-1.5">
              Selected Work
            </h2>
          </div>

          {/* Single-row scrollable filter pills on mobile */}
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#18181B] text-[#FAF9F6]'
                    : 'text-[#57534E] border border-[#E7E5E4] bg-[#FFFFFF] hover:text-[#18181B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map((project, idx) => {
            const isWide = idx === 0 && activeCategory === 'All';
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`bento-card p-5 sm:p-6 lg:p-7 flex flex-col justify-between group ${
                  isWide ? 'md:col-span-2' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#78716C]">
                      0{projectsData.indexOf(project) + 1}
                    </span>
                    <span className="text-[#C2410C]">{project.badge}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-[#18181B] group-hover:text-[#C2410C] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs font-mono text-[#78716C] mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {project.description}
                  </p>

                  {project.metrics && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 pt-0.5">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="text-[11px] sm:text-xs font-mono">
                          <span className="text-[#18181B] font-semibold">{m.value}</span>{' '}
                          <span className="text-[#78716C]">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#E7E5E4] space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#F4F2EE] border border-[#E7E5E4] text-[10px] sm:text-[11px] font-mono text-[#57534E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-[#18181B] hover:text-[#C2410C] transition-colors cursor-pointer py-1"
                    >
                      Case Study &rarr;
                    </button>
                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#57534E] hover:text-[#18181B] inline-flex items-center gap-1 py-1"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#57534E] hover:text-[#18181B] inline-flex items-center gap-0.5 py-1"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl max-h-[90svh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#FFFFFF] border border-[#E7E5E4] p-5 sm:p-8 z-10 space-y-5"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full border border-[#E7E5E4] text-[#57534E] hover:text-[#18181B] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-10">
                <span className="text-[11px] font-mono text-[#C2410C]">
                  {selectedProject.badge}
                </span>
                <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#18181B] mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-xs font-mono text-[#78716C] mt-0.5">
                  {selectedProject.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                  <div className="text-[10px] font-mono uppercase text-[#78716C] mb-1.5">Problem</div>
                  <p className="text-xs text-[#57534E] leading-relaxed">{selectedProject.problem}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                  <div className="text-[10px] font-mono uppercase text-[#EA580C] mb-1.5">Solution</div>
                  <p className="text-xs text-[#57534E] leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                <div className="text-[10px] font-mono uppercase text-[#78716C] mb-1">Architecture</div>
                <p className="text-xs font-mono text-[#18181B] leading-relaxed">{selectedProject.architecture}</p>
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase text-[#78716C] mb-2">Highlights</div>
                <ul className="space-y-1.5 text-xs text-[#57534E]">
                  {selectedProject.keyFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E7E5E4] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#18181B] text-[#FAF9F6] text-xs font-semibold"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-[#E7E5E4] text-[#18181B] text-xs font-medium"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-mono text-[#78716C] hover:text-[#18181B] cursor-pointer py-1"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
