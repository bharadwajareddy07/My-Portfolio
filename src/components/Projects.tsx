import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  CheckCircle,
  ShieldCheck,
  Layers,
  X,
  Maximize2
} from 'lucide-react';
import { projectsData, type ProjectDetail } from '../data/projects';

const categories = ['All', 'Web Application', 'Client Project', 'Automation', 'Portfolio'] as const;

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070B14] overflow-hidden">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#2F6BFF]/8 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#00D4FF]/6 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1321] border border-[#1E293B] text-xs font-mono text-[#00D4FF] mb-3">
            <span>&lt;projects /&gt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC]">
            Featured Projects
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-2xl">
            Full-stack web apps, offline PWAs, workflow automations, and client solutions shipped with measurable impact.
          </p>
          <div className="w-12 h-1 bg-[#2F6BFF] rounded-full mt-4" />
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2F6BFF] text-white shadow-md shadow-[#2F6BFF]/25'
                    : 'bg-[#0D1321] text-[#94A3B8] border border-[#1E293B] hover:text-[#F8FAFC] hover:border-[#2F6BFF]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-3xl bg-[#0D1321] border border-[#1E293B] hover:border-[#2F6BFF]/50 p-6 flex flex-col justify-between shadow-xl transition-all group"
            >
              <div>
                {/* Top badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-[#131B2E] border border-[#2F6BFF]/30 text-[11px] font-mono text-[#00D4FF]">
                    {project.badge}
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    0{projectsData.indexOf(project) + 1}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#00D4FF] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-[#38BDF8] mt-1 mb-3">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Key Metrics */}
                {project.metrics && (
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-[#070B14] border border-[#1E293B] px-2 py-2 text-center"
                      >
                        <div className="text-xs font-bold font-mono text-[#F8FAFC] truncate">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-[#64748B] truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-[#1E293B]/80 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-[#070B14] border border-[#1E293B] text-[11px] font-mono text-[#94A3B8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2F6BFF] hover:bg-[#2557D6] text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Details</span>
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#131B2E] hover:bg-[#1E293B] text-[#F8FAFC] text-xs font-medium border border-[#1E293B] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#070B14] hover:bg-[#131B2E] text-[#00D4FF] text-xs font-medium border border-[#1E293B] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-3xl rounded-3xl bg-[#0D1321] border border-[#1E293B] p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-[#070B14] border border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="pr-12 mb-6">
                <span className="px-3 py-1 rounded-md bg-[#131B2E] border border-[#2F6BFF]/40 text-xs font-mono text-[#00D4FF] mb-2 inline-block">
                  {selectedProject.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-[#00D4FF] font-mono mt-1">
                  {selectedProject.subtitle}
                </p>
              </div>

              <div className="space-y-6 text-sm text-[#94A3B8]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#070B14] border border-[#1E293B]">
                    <h4 className="text-xs font-mono uppercase text-[#38BDF8] mb-2 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" />
                      The Problem
                    </h4>
                    <p className="text-xs leading-relaxed">{selectedProject.problem}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#070B14] border border-[#1E293B]">
                    <h4 className="text-xs font-mono uppercase text-[#00D4FF] mb-2 flex items-center gap-1.5">
                      <Layers className="w-4 h-4" />
                      The Solution
                    </h4>
                    <p className="text-xs leading-relaxed">{selectedProject.solution}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#070B14] border border-[#1E293B]">
                  <h4 className="text-xs font-mono uppercase text-[#F8FAFC] mb-2">Architecture</h4>
                  <p className="text-xs font-mono text-[#00D4FF]">{selectedProject.architecture}</p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase text-[#64748B] mb-3">Key Features</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.keyFeatures.map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-xs">
                        <CheckCircle className="w-3.5 h-3.5 text-[#2F6BFF] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg bg-[#070B14] border border-[#1E293B] text-xs font-mono text-[#F8FAFC]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2F6BFF] hover:bg-[#2557D6] text-white text-xs font-medium transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#131B2E] border border-[#1E293B] text-[#00D4FF] text-xs font-medium"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 rounded-xl bg-[#070B14] hover:bg-[#131B2E] text-[#94A3B8] hover:text-[#F8FAFC] text-xs border border-[#1E293B] cursor-pointer"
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
