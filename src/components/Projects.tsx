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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5">
          <div>
            <span className="text-[11px] font-mono text-[#EA580C] tracking-wider uppercase">
              03 / Projects
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#18181B] mt-0.5">
              Selected Work
            </h2>
          </div>

          <div className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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

        {/* Horizontal snap-scroll carousel on mobile, compact grid on desktop */}
        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="bento-card p-4 sm:p-5 flex flex-col justify-between min-w-[82vw] sm:min-w-[320px] md:min-w-0 snap-start group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-[#78716C]">0{projectsData.indexOf(project) + 1}</span>
                  <span className="text-[#C2410C]">{project.badge}</span>
                </div>

                <div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-[#18181B] group-hover:text-[#C2410C] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[11px] font-mono text-[#78716C] truncate">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-xs text-[#57534E] leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E7E5E4] space-y-2.5">
                <div className="flex flex-wrap gap-1">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 py-0.5 rounded bg-[#F4F2EE] border border-[#E7E5E4] text-[10px] font-mono text-[#57534E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-[#18181B] hover:text-[#C2410C] cursor-pointer"
                  >
                    Details &rarr;
                  </button>
                  <div className="flex items-center gap-2.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#57534E] hover:text-[#18181B] inline-flex items-center gap-1"
                    >
                      <Github className="w-3 h-3" />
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
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="md:hidden text-[10px] font-mono text-[#78716C] mt-1 text-right">
          Swipe horizontally &rarr;
        </p>
      </div>

      {/* Bottom-sheet / modal */}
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
              className="relative w-full max-w-2xl max-h-[88svh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#FFFFFF] border border-[#E7E5E4] p-5 sm:p-7 z-10 space-y-4"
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
                <span className="text-[11px] font-mono text-[#C2410C]">{selectedProject.badge}</span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#18181B] mt-0.5">
                  {selectedProject.title}
                </h3>
                <p className="text-xs font-mono text-[#78716C]">{selectedProject.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                  <div className="text-[10px] font-mono uppercase text-[#78716C] mb-1">Problem</div>
                  <p className="text-xs text-[#57534E] leading-relaxed">{selectedProject.problem}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                  <div className="text-[10px] font-mono uppercase text-[#EA580C] mb-1">Solution</div>
                  <p className="text-xs text-[#57534E] leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                <div className="text-[10px] font-mono uppercase text-[#78716C] mb-1">Architecture</div>
                <p className="text-xs font-mono text-[#18181B]">{selectedProject.architecture}</p>
              </div>

              <ul className="space-y-1 text-xs text-[#57534E]">
                {selectedProject.keyFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#E7E5E4] flex items-center justify-between gap-2">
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
                      <span>Live</span>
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
