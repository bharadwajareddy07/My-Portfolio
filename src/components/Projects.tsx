import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, X, Terminal, Droplets, Heart, Workflow, Globe, Anchor } from 'lucide-react';
import { projectsData, type ProjectDetail } from '../data/projects';

interface WorkCard extends ProjectDetail {
  filterGroup: 'web' | 'automation';
  wide?: boolean;
  posterImage?: string;
  posterGradient: string;
  posterIcon: React.ElementType;
  posterLabel: string;
}

const workItems: WorkCard[] = [
  {
    id: 'royalsmarine',
    title: 'RoyalsMarine',
    subtitle: 'Aquaculture Operations & Farm Management Platform',
    category: 'Web Application',
    badge: 'Featured Project',
    accentColor: '#2563eb',
    filterGroup: 'web',
    wide: true,
    posterImage: '/royalsmarine.jpg',
    posterGradient: 'from-[#1d4ed8] via-[#1e40af] to-[#0f172a]',
    posterIcon: Anchor,
    posterLabel: '4 User Roles · 5 KPIs · GPS Visualization',
    description:
      'Centralized platform digitizing aquaculture operations for farm management, pond records, and feed performance tracking across 4 user roles and 5 core performance indicators.',
    problem: '',
    solution: '',
    architecture:
      'Role-Based Web Platform (Admin / ASM / Agent / Dealer) → Unified KPI Monitoring → GPS Farm Record Visualization.',
    technologies: ['React', 'JavaScript', 'APIs', 'SQL', 'GPS Visualization'],
    metrics: [
      { label: 'User Roles', value: '4' },
      { label: 'Core KPIs', value: '5' },
      { label: 'Mapping', value: 'GPS' },
    ],
    keyFeatures: [
      'Centralized farm management, pond records, and feed performance tracking',
      'Connects 4 user roles: Admin, ASM, Agent, and Dealer',
      'Integrates 5 KPIs: FCR, ABW, biomass, mortality, and harvest',
      'GPS-based farm visualization linking locations with digital records',
    ],
    githubUrl: 'https://github.com/bharadwajareddy07',
    liveDemoUrl: 'https://royalsmarine-admin.vercel.app/login',
  },
  {
    ...projectsData[0],
    filterGroup: 'web',
    posterImage: '/gitsprint.jpg',
    posterGradient: 'from-[#083344] via-[#155e75] to-[#0f172a]',
    posterIcon: Terminal,
    posterLabel: '20 Missions · 10 Modules · IndexedDB PWA',
  },
  {
    ...projectsData[1],
    filterGroup: 'web',
    posterImage: '/royals-aqua-lab.png',
    posterGradient: 'from-[#172554] via-[#1d4ed8] to-[#0f172a]',
    posterIcon: Droplets,
    posterLabel: '5+ Calculations · SheetJS · jsPDF A4',
  },
  {
    ...projectsData[2],
    subtitle: 'Freelance · US Client — Digital Wedding Platform',
    badge: 'US Client Project',
    filterGroup: 'web',
    posterImage: '/wedding-website.jpg',
    posterGradient: 'from-[#4a044e] via-[#86198f] to-[#0f172a]',
    posterIcon: Heart,
    posterLabel: 'US Client · IST & EST · −60.8% Video',
  },
  {
    ...projectsData[3],
    filterGroup: 'automation',
    wide: true,
    posterImage: '/workflow-automation.jpg',
    posterGradient: 'from-[#3b0764] via-[#6d28d9] to-[#1e1b4b]',
    posterIcon: Workflow,
    posterLabel: 'n8n · Google Forms · Google Sheets · Email',
  },
  {
    ...projectsData[4],
    filterGroup: 'web',
    posterImage: '/portfolio-cover.jpg',
    posterGradient: 'from-[#18181b] via-[#312e81] to-[#09090b]',
    posterIcon: Globe,
    posterLabel: 'React 19 · TypeScript · Vite · Tailwind',
  },
];

const filterDefs = [
  { key: 'all', label: 'All', count: workItems.length },
  { key: 'web', label: 'Web Development', count: workItems.filter((w) => w.filterGroup === 'web').length },
  { key: 'automation', label: 'Automation', count: workItems.filter((w) => w.filterGroup === 'automation').length },
] as const;

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selected, setSelected] = useState<WorkCard | null>(null);

  const visible =
    activeFilter === 'all' ? workItems : workItems.filter((w) => w.filterGroup === activeFilter);

  return (
    <>
      {/* WORK SPLIT INTRO (Matches NikCodez My Work + tilted phone mockup) */}
      <section id="work" className="py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-10 lg:gap-12">
            {/* Left */}
            <div className="flex-1 lg:max-w-[430px] xl:max-w-[490px] text-center lg:text-left">
              <h2 className="font-sans font-extrabold text-white leading-none text-5xl sm:text-7xl lg:text-[6.2rem] mb-5 sm:mb-7">
                My
                <br className="hidden lg:block" />{' '}
                Work
              </h2>
              <p className="font-mono text-xs sm:text-base lg:text-[1.05rem] text-[#faf1f1] leading-relaxed">
                Built production web apps, offline-capable PWAs, client sites, and end-to-end RAG pipelines using Python, React, FastAPI, Qdrant, and SQL.
                <br />
                Focused on Software Engineering, RAG, and Full-Stack development.
              </p>
            </div>

            {/* Right: Featured Project Callout (lower-left) + Tilted Phone Mockup */}
            <div className="flex-1 relative flex flex-col sm:flex-row items-center sm:items-end justify-center lg:justify-end gap-8 sm:gap-10 lg:gap-12 w-full min-h-[380px] lg:min-h-[460px]">
              {/* Featured label + hand-drawn curved purple arrow pointing up-right to phone */}
              <div className="flex flex-col items-center sm:items-start gap-2.5 z-10 order-2 sm:order-1 shrink-0 text-center sm:text-left sm:pb-6 lg:pb-8">
                <svg
                  className="hidden sm:block w-36 h-32 lg:w-44 lg:h-36 ml-14 lg:ml-16 -mb-1 text-[#b46cff]"
                  viewBox="0 0 180 155"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Hand-drawn hollow curved ribbon arrow matching reference */}
                  <path
                    d="M30 146 C 34 86, 76 34, 137 29 L 128 13 L 159 25 L 144 53 L 131 39"
                    stroke="currentColor"
                    strokeWidth="4.2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                  <path
                    d="M33 149 C 42 92, 84 46, 136 40"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-sans font-semibold text-lg sm:text-[22px] text-white tracking-tight leading-tight">
                  Featured Project
                </span>
                <h3 className="font-mono text-2xl sm:text-[32px] font-bold text-white leading-tight tracking-tight whitespace-nowrap">
                  RoyalsMarine
                </h3>
                <a
                  href="#filter-section"
                  className="mt-2 inline-block px-7 py-3 rounded-[6px] bg-[#9333ea] hover:bg-[#7e22ce] text-white font-mono text-sm sm:text-[15px] font-bold transition-all hover:-translate-y-0.5 shadow-lg shadow-[#9333ea]/25"
                >
                  View Project
                </a>
              </div>

              {/* 3D Flipping iPhone Pro Mockup (8s linear 360° flip, pauses on hover) */}
              <div
                onClick={() => setSelected(workItems[0])}
                className="order-1 sm:order-2 phone-scene shrink-0 cursor-pointer"
                title="Hover to pause · Click to inspect RoyalsMarine"
              >
                <div className="phone-3d">
                  <div className="phone-body">
                    <span className="phone-btn-right" />
                    <span className="phone-btn-left-top" />
                    <span className="phone-btn-left-mid" />
                    <span className="phone-btn-left-low" />
                  </div>

                  {/* Front iPhone Screen — Dynamic Island + White RoyalsMarine UI + Home Bar */}
                  <div className="phone-face phone-front px-3 sm:px-4 text-center">
                    <div className="phone-notch" />
                    <div className="space-y-1.5 sm:space-y-2.5 w-full my-auto">
                      <img
                        src="https://royals-aqualab.pages.dev/logo.png"
                        alt="RoyalsMarine Logo"
                        className="w-12 h-12 sm:w-20 sm:h-20 object-contain mx-auto"
                      />
                      <div>
                        <h2 className="no-highlight text-[14px] sm:text-[20px] font-bold text-[#0f172a] leading-tight">
                          RoyalsMarine
                        </h2>
                        <p className="text-[#475569] text-[8.5px] sm:text-[11px] mt-0.5 sm:mt-1 leading-snug">
                          Centralized aquaculture operations &amp; farm management
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-1 sm:gap-1.5 font-mono text-[8px] sm:text-[9px]">
                        <div className="p-1.5 sm:p-2 rounded-md sm:rounded-lg bg-[#f1f5f9] border border-[#e2e8f0]">
                          <div className="text-[#1d4ed8] font-bold text-[9.5px] sm:text-[11px]">4 Roles</div>
                          <div className="text-[#475569] leading-tight">Admin · ASM · Agent</div>
                        </div>
                        <div className="p-1.5 sm:p-2 rounded-md sm:rounded-lg bg-[#f1f5f9] border border-[#e2e8f0]">
                          <div className="text-[#1d4ed8] font-bold text-[9.5px] sm:text-[11px]">5 KPIs</div>
                          <div className="text-[#475569] leading-tight">FCR · ABW · Biomass</div>
                        </div>
                      </div>
                      <div className="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-md sm:rounded-lg bg-[#2563eb] font-mono text-[8px] sm:text-[9px] text-white font-semibold">
                        GPS Farm Visualization
                      </div>
                    </div>
                    <div className="phone-home-bar" />
                  </div>

                  {/* Back iPhone Pro Titanium Panel — Iconic 3-Lens Triangular Camera */}
                  <div className="phone-face phone-back">
                    <div className="iphone-camera-bump">
                      <div className="iphone-lens iphone-lens-1" />
                      <div className="iphone-lens iphone-lens-2" />
                      <div className="iphone-lens iphone-lens-3" />
                      <div className="iphone-flash" />
                      <div className="iphone-lidar" />
                    </div>
                    <div className="phone-logo">
                      <span className="font-mono text-base font-semibold tracking-tight text-white/75">
                        Bharadwaj<span className="text-[#66d9ed]">.</span><span className="text-[#9b51e0]">_</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER BAR + POSTER GRID (Matches NikCodez #filter-section) */}
      <section id="filter-section" className="pb-16 pt-4 overflow-x-clip">
        <div className="section-container">
          <div className="mb-6 sm:mb-8 w-full overflow-x-auto no-scrollbar">
            <h3 className="font-mono text-xs sm:text-base text-[#aaa] flex flex-nowrap sm:flex-wrap items-center gap-x-2 gap-y-1 whitespace-nowrap">
              <span>Filter by</span>
              {filterDefs.map((f, idx) => (
                <React.Fragment key={f.key}>
                  <button
                    type="button"
                    onClick={() => setActiveFilter(f.key)}
                    className={`cursor-pointer transition-colors ${activeFilter === f.key
                      ? 'text-[#03f3f7] font-bold'
                      : 'text-[#aaa] hover:text-[#03f3f7]'
                      }`}
                  >
                    {f.label}
                    <sup className="ml-0.5 text-[10px]">0{f.count}</sup>
                  </button>
                  {idx < filterDefs.length - 1 && <span className="text-[#555]">/</span>}
                </React.Fragment>
              ))}
            </h3>
          </div>

          {activeFilter === 'all' ? (
            <div className="flex flex-col gap-6 md:gap-8 pb-4 md:pb-8">
              {[0, 2, 4].map((startIdx, rowIdx) => {
                const rowCards = visible.slice(startIdx, startIdx + 2);
                return (
                  <div
                    key={`row-${rowIdx}`}
                    className="contents md:grid md:grid-cols-3 md:gap-6 md:items-start"
                  >
                    {rowCards.map((project, colIdx) => {
                      const idx = startIdx + colIdx;
                      const Icon = project.posterIcon;
                      const isLarge = idx === 0 || idx === 3 || idx === 4;
                      return (
                        <motion.article
                          key={project.id}
                          initial={{ opacity: 0, y: 32 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.15 }}
                          transition={{ duration: 0.45, delay: colIdx * 0.12, ease: 'easeOut' }}
                          onClick={() => setSelected(project)}
                          style={{
                            top: `${76 + idx * 12}px`,
                            zIndex: idx + 1,
                          }}
                          className={`sticky md:static bg-[#1a1a1a] rounded-none overflow-hidden cursor-pointer flex flex-col group border border-white shadow-[0_-10px_30px_rgba(0,0,0,0.45)] md:shadow-none hover:border-[#8be9fd] transition-colors ${isLarge ? 'md:col-span-2' : 'md:col-span-1'
                            }`}
                        >
                          {project.liveDemoUrl ? (
                            project.posterImage ? (
                              <a
                                href={project.liveDemoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                aria-label={`Open ${project.title} live webpage`}
                                className={`block relative w-full overflow-hidden bg-[#1d4ed8] ${isLarge ? 'h-[215px] sm:h-[340px]' : 'h-[180px] sm:h-[225px]'
                                  }`}
                              >
                                <img
                                  src={project.posterImage}
                                  alt={project.title}
                                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                                />
                              </a>
                            ) : (
                              <a
                                href={project.liveDemoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                aria-label={`Open ${project.title} live webpage`}
                                className={`relative w-full bg-gradient-to-br ${project.posterGradient} flex flex-col items-center justify-center p-6 overflow-hidden ${isLarge ? 'h-[215px] sm:h-[340px]' : 'h-[180px] sm:h-[225px]'
                                  }`}
                              >
                                <Icon
                                  className="w-12 h-12 sm:w-14 sm:h-14 text-white/90 group-hover:scale-110 transition-transform duration-300"
                                  strokeWidth={1.5}
                                />
                                <span className="mt-3 font-mono text-[10px] sm:text-xs text-white/75 tracking-wider text-center">
                                  {project.posterLabel}
                                </span>
                              </a>
                            )
                          ) : project.posterImage ? (
                            <div
                              className={`block relative w-full overflow-hidden bg-[#1d4ed8] ${isLarge ? 'h-[215px] sm:h-[340px]' : 'h-[180px] sm:h-[225px]'
                                }`}
                            >
                              <img
                                src={project.posterImage}
                                alt={project.title}
                                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                              />
                            </div>
                          ) : (
                            <div
                              className={`relative w-full bg-gradient-to-br ${project.posterGradient} flex flex-col items-center justify-center p-6 overflow-hidden ${isLarge ? 'h-[215px] sm:h-[340px]' : 'h-[180px] sm:h-[225px]'
                                }`}
                            >
                              <Icon
                                className="w-12 h-12 sm:w-14 sm:h-14 text-white/90 group-hover:scale-110 transition-transform duration-300"
                                strokeWidth={1.5}
                              />
                              <span className="mt-3 font-mono text-[10px] sm:text-xs text-white/75 tracking-wider text-center">
                                {project.posterLabel}
                              </span>
                            </div>
                          )}

                          <div className="p-4 sm:p-6">
                            <h3 className="text-base sm:text-[1.08rem] font-bold text-white group-hover:text-[#8be9fd] transition-colors leading-snug">
                              {project.title}
                            </h3>
                            <p className="text-xs text-[#888] mt-1.5 capitalize">
                              {project.category}
                            </p>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 md:items-start gap-6">
              {visible.map((project, idx) => {
                const Icon = project.posterIcon;
                return (
                  <article
                    key={project.id}
                    onClick={() => setSelected(project)}
                    style={{
                      top: `${76 + idx * 12}px`,
                      zIndex: idx + 1,
                    }}
                    className="sticky md:static bg-[#1a1a1a] rounded-none overflow-hidden cursor-pointer flex flex-col group border border-white shadow-[0_-10px_30px_rgba(0,0,0,0.45)] md:shadow-none hover:border-[#8be9fd] transition-colors"
                  >
                    {project.liveDemoUrl ? (
                      project.posterImage ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${project.title} live webpage`}
                          className="block relative w-full overflow-hidden bg-[#1d4ed8] h-[195px] sm:h-[240px]"
                        >
                          <img
                            src={project.posterImage}
                            alt={project.title}
                            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </a>
                      ) : (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${project.title} live webpage`}
                          className={`relative w-full bg-gradient-to-br ${project.posterGradient} flex flex-col items-center justify-center p-6 overflow-hidden h-[195px] sm:h-[240px]`}
                        >
                          <Icon
                            className="w-12 h-12 sm:w-14 sm:h-14 text-white/90 group-hover:scale-110 transition-transform duration-300"
                            strokeWidth={1.5}
                          />
                          <span className="mt-3 font-mono text-[10px] sm:text-xs text-white/75 tracking-wider text-center">
                            {project.posterLabel}
                          </span>
                        </a>
                      )
                    ) : project.posterImage ? (
                      <div className="block relative w-full overflow-hidden bg-[#1d4ed8] h-[195px] sm:h-[240px]">
                        <img
                          src={project.posterImage}
                          alt={project.title}
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div
                        className={`relative w-full bg-gradient-to-br ${project.posterGradient} flex flex-col items-center justify-center p-6 overflow-hidden h-[195px] sm:h-[240px]`}
                      >
                        <Icon
                          className="w-12 h-12 sm:w-14 sm:h-14 text-white/90 group-hover:scale-110 transition-transform duration-300"
                          strokeWidth={1.5}
                        />
                        <span className="mt-3 font-mono text-[10px] sm:text-xs text-white/75 tracking-wider text-center">
                          {project.posterLabel}
                        </span>
                      </div>
                    )}

                    <div className="p-4 sm:p-6">
                      <h3 className="text-base sm:text-[1.08rem] font-bold text-white group-hover:text-[#8be9fd] transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#888] mt-1.5 capitalize">
                        {project.category}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl max-h-[88svh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#141418] border border-white/15 p-5 sm:p-8 z-10 space-y-5"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 rounded-full border border-white/15 text-[#9ca3af] hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pr-10">
                <span className="font-mono text-xs text-[#8be9fd]">{selected.badge}</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  {selected.title}
                </h3>
                <p className="font-mono text-xs text-[#9ca3af] mt-0.5">{selected.subtitle}</p>
              </div>

              {/* Key Metrics Strip (replaces Problem / Solution) */}
              {selected.metrics && selected.metrics.length > 0 && (
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {selected.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3 sm:p-4 rounded-xl bg-white/[0.04] border border-white/10 text-center"
                    >
                      <div className="font-mono text-base sm:text-xl font-bold text-[#8be9fd]">
                        {m.value}
                      </div>
                      <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#9ca3af] mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="font-mono uppercase text-[11px] text-[#9ca3af] mb-1">Architecture</div>
                <p className="font-mono text-xs text-[#8be9fd]">{selected.architecture}</p>
              </div>

              <ul className="space-y-1.5 text-xs text-[#cfcfcf]">
                {selected.keyFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#7c5cff] shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {selected.filterGroup !== 'automation' && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7c5cff] hover:bg-[#6a48f5] text-white text-xs font-semibold"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {selected.liveDemoUrl && (
                    <a
                      href={selected.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-white/15 text-white text-xs"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="font-mono text-xs text-[#9ca3af] hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
