import React from 'react';
import { Code2, Layout, Cpu } from 'lucide-react';

const expertiseItems = [
  {
    title: 'Software\nDevelopment',
    icon: Code2,
    desc: 'Skilled in Python, C, and SQL with strong problem-solving fundamentals and API architecture.',
  },
  {
    title: 'Frontend\nDevelopment',
    icon: Layout,
    desc: 'Building responsive UIs and offline PWAs using HTML5, CSS, JavaScript, React, Node.js, and FastAPI.',
  },
  {
    title: 'RAG & LLM\nWorkflows',
    icon: Cpu,
    desc: 'Engineering document intelligence with LlamaIndex, Qdrant 384-dim vectors, Groq inference, and Inngest.',
  },
];

export const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="section-spacing">
      <div className="section-container">
        <h2 className="text-center text-3xl sm:text-5xl lg:text-[4rem] font-semibold tracking-[0.03em] text-white leading-[1.1]">
          My Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 sm:mt-14">
          {expertiseItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-start p-7 sm:p-8 border-[3px] border-[#8f8989] rounded-[5px] bg-transparent backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-[#b7a9ef]"
              >
                <div className="flex items-center gap-4 mb-6">
                  <Icon className="w-11 h-11 text-white shrink-0" strokeWidth={1.6} />
                  <h3 className="text-xl sm:text-[1.6rem] font-bold leading-[1.25] whitespace-pre-line bg-gradient-to-br from-[#bcb4b9] to-[#9279c6] bg-clip-text text-transparent">
                    {item.title}
                  </h3>
                </div>

                <div className="pl-5 py-2 border-l-[3px] border-white/15">
                  <p className="font-mono text-sm sm:text-[15px] text-[#fcf9f9] leading-[1.85]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
