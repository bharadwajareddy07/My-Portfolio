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
    <section id="projects" className="py-24 bg-[#FAF9F6] border-b border-[#E7E5E4]/80">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
              03 / Projects
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] mt-2">
              Selected Work
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#18181B] text-[#FAF9F6]'
                    : 'text-[#57534E] border border-[#E7E5E4] hover:text-[#18181B] hover:border-[#A8A29E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, idx) => {
            const isWide = idx === 0 && activeCategory === 'All';
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`bento-card p-6 sm:p-7 flex flex-col justify-between group ${
                  isWide ? 'md:col-span-2' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#78716C]">
                      0{projectsData.indexOf(project) + 1}
                    </span>
                    <span className="text-[#C2410C]">{project.badge}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#18181B] group-hover:text-[#C2410C] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-[#78716C] mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {project.description}
                  </p>

                  {project.metrics && (
                    <div className="flex flex-wrap gap-3 pt-1">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="text-xs font-mono">
                          <span className="text-[#18181B] font-semibold">{m.value}</span>{' '}
                          <span className="text-[#78716C]">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-5 border-t border-[#E7E5E4] space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#F4F2EE] border border-[#E7E5E4] text-[11px] font-mono text-[#57534E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-[#18181B] hover:text-[#C2410C] transition-colors cursor-pointer"
                    >
                      Case Study &rarr;
                    </button>
                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#57534E] hover:text-[#18181B] inline-flex items-center gap-1"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#57534E] hover:text-[#18181B] inline-flex items-center gap-0.5"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] border border-[#E7E5E4] p-6 sm:p-8 z-10 space-y-6"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full border border-[#E7E5E4] text-[#57534E] hover:text-[#18181B] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-10">
                <span className="text-xs font-mono text-[#C2410C]">
                  {selectedProject.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-xs font-mono text-[#78716C] mt-1">
                  {selectedProject.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                  <div className="text-[11px] font-mono uppercase text-[#78716C] mb-2">Problem</div>
                  <p className="text-xs text-[#57534E] leading-relaxed">{selectedProject.problem}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                  <div className="text-[11px] font-mono uppercase text-[#EA580C] mb-2">Solution</div>
                  <p className="text-xs text-[#57534E] leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                <div className="text-[11px] font-mono uppercase text-[#78716C] mb-1.5">Architecture</div>
                <p className="text-xs font-mono text-[#18181B]">{selectedProject.architecture}</p>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase text-[#78716C] mb-2.5">Highlights</div>
                <ul className="space-y-1.5 text-xs text-[#57534E]">
                  {selectedProject.keyFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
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
                  className="text-xs font-mono text-[#78716C] hover:text-[#18181B] cursor-pointer"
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
