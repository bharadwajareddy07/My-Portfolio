import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  url: string;
}

const fallbackRepos: GitHubRepo[] = [
  {
    name: 'RAG',
    description: 'End-to-end Retrieval-Augmented Generation PDF analyzer with Qdrant vector search.',
    language: 'Python',
    url: 'https://github.com/bharadwajareddy07/RAG',
  },
  {
    name: 'My-Portfolio',
    description: 'Personal developer portfolio built with React 19, TypeScript, Vite, and Tailwind CSS.',
    language: 'TypeScript',
    url: 'https://github.com/bharadwajareddy07/My-Portfolio',
  },
  {
    name: 'GitSprint',
    description: 'Offline-capable PWA featuring 20 interactive Git missions across 10 modules.',
    language: 'JavaScript',
    url: 'https://github.com/bharadwajareddy07',
  },
];

export const GitHubSection: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>(fallbackRepos);

  useEffect(() => {
    fetch('https://api.github.com/users/bharadwajareddy07/repos?sort=updated&per_page=6')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setRepos(
            data.slice(0, 3).map((item: { name: string; description?: string; language?: string; html_url?: string }) => ({
              name: item.name,
              description: item.description || 'Public repository focused on software engineering and RAG.',
              language: item.language || 'Code',
              url: item.html_url || 'https://github.com/bharadwajareddy07',
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section id="github" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <span className="text-[11px] font-mono text-[#EA580C] tracking-wider uppercase">
              07 / Open Source
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18181B] mt-2">
              GitHub Repositories
            </h2>
          </div>

          <a
            href="https://github.com/bharadwajareddy07"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-[#18181B] hover:text-[#C2410C]"
          >
            <Github className="w-4 h-4" />
            <span>@bharadwajareddy07</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3 -mx-4 px-4 pb-1 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-4">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card p-4 sm:p-5 flex flex-col justify-between min-w-[76vw] sm:min-w-[260px] md:min-w-0 snap-start group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-display text-lg font-semibold text-[#18181B] group-hover:text-[#C2410C] transition-colors truncate">
                    {repo.name}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-[#78716C] group-hover:text-[#18181B] shrink-0" />
                </div>
                <p className="text-xs text-[#57534E] leading-relaxed line-clamp-2">
                  {repo.description}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E7E5E4] flex items-center gap-2 text-[11px] font-mono text-[#78716C]">
                <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                <span>{repo.language}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
