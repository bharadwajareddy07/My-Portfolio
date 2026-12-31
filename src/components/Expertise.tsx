import React from 'react';
import { Code2, Layout, Cpu } from 'lucide-react';

const expertiseItems = [
  {
    title: 'Software\nDevelopment',
    accent: '#df058d',
    icon: Code2,
    desc: 'Experienced in Python, C, and SQL for clean application logic, backend APIs, and relational data workflows.',
  },
  {
    title: 'Frontend Dev\nReact, NextJS',
    accent: '#2c49d8',
    icon: Layout,
    desc: 'Passionate about UI/UX. Building responsive web apps and offline PWAs with HTML5, CSS, JS, React, and FastAPI.',
  },
  {
    title: 'RAG & LLM\nWorkflows',
    accent: '#ff6b2b',
    icon: Cpu,
    desc: 'Engineering document intelligence with LlamaIndex, Qdrant 384-dim vectors, Groq inference, and Inngest.',
  },
];

export const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="section-spacing">
      <div className="section-container">
        <h2 className="text-center text-3xl sm:text-5xl lg:text-[4rem] font-semibold tracking-[0.02em] text-white leading-[1.1]">
          My Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 mt-10 sm:mt-14 border-[2px] border-[#8f8989]/70 divide-y md:divide-y-0 md:divide-x divide-[#8f8989]/70 bg-[#141418]/50 backdrop-blur-md">
          {expertiseItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between p-7 sm:p-9 transition-all duration-300 hover:bg-white/[0.025]"
              >
                <div>
                  <div className="flex items-start gap-4 mb-6">
                    <Icon className="w-10 h-10 text-white shrink-0 mt-1" strokeWidth={1.5} />
                    <div>
                      <h3 className="text-xl sm:text-[1.45rem] font-bold leading-[1.2] whitespace-pre-line text-white">
                        {item.title}
                      </h3>
                      <div
                        className="h-[6px] w-24 mt-1.5 opacity-90"
                        style={{ backgroundColor: item.accent }}
                      />
                    </div>
                  </div>

                  {/* Signature tamalsen.dev <h3>...</h3> code block framing */}
                  <div className="font-mono text-xs text-[#6b7280] space-y-1.5">
                    <div>&lt;h3&gt;</div>
                    <p className="pl-4 border-l border-white/20 font-mono text-[13px] sm:text-sm text-[#e4e4e7] leading-[1.75]">
                      {item.desc}
                    </p>
                    <div>&lt;/h3&gt;</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
