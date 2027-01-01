import React from 'react';
import { Monitor, Atom, Cpu } from 'lucide-react';

const expertiseItems = [
  {
    line1: 'Software',
    line2: 'Development',
    accent: '#df058d',
    icon: Monitor,
    desc: 'Experienced in Python, C, and SQL for clean application logic, backend APIs, and relational data workflows.',
  },
  {
    line1: 'Frontend Dev',
    line2: 'React, Node.js',
    accent: '#2c49d8',
    icon: Atom,
    desc: 'Passionate about UI/UX. Building responsive web apps and offline PWAs in HTML5, CSS, JS, React, and FastAPI.',
  },
  {
    line1: 'RAG & LLM',
    line2: 'Workflows',
    accent: '#ff6b2b',
    icon: Cpu,
    desc: 'Skilled in building document intelligence with LlamaIndex, Qdrant 384-dim vectors, Groq, and Inngest.',
  },
];

export const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="relative py-14 sm:py-24 bg-[#1a191d] overflow-hidden">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Heading matching tamalsen.dev size */}
        <h2 className="text-center font-sans font-semibold text-white tracking-[-0.02em] leading-[1.08] text-[2.45rem] sm:text-6xl lg:text-[75px] mb-8 sm:mb-14">
          My Expertise
        </h2>

        {/* Joined sharp 3-column bordered panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-[4px] border-[#a3a3a3]/90 divide-y-[4px] md:divide-y-0 md:divide-x-[4px] divide-[#a3a3a3]/90 bg-[#1a191d]/90">
          {expertiseItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.line1}
                className="px-5 py-7 sm:px-9 sm:py-10 flex flex-col justify-start min-h-0 md:min-h-[330px]"
              >
                {/* Icon + 2-line title with colored highlighter bar BEHIND bottom of line 1 */}
                <div className="flex items-start gap-4 mb-7">
                  <Icon
                    className="w-10 h-10 text-white shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-sans font-semibold text-[23px] sm:text-[26px] leading-[1.22] text-white">
                    <span className="relative inline-block z-0">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-[2px] h-[7px] -z-10"
                        style={{ backgroundColor: item.accent }}
                      />
                      {item.line1}
                    </span>
                    <br />
                    <span>{item.line2}</span>
                  </h3>
                </div>

                {/* Exact <h3> ... </h3> monospace framed description */}
                <div className="font-mono text-[14px] text-white/30 space-y-2">
                  <div>&lt;h3&gt;</div>
                  <p className="ml-3.5 pl-4 py-0.5 border-l border-white/30 font-mono text-[14px] sm:text-[15px] leading-[1.65] text-white/95">
                    {item.desc}
                  </p>
                  <div>&lt;/h3&gt;</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Subtle faded VS Code HTML easter egg peeking underneath the panel */}
        <pre
          aria-hidden="true"
          className="pointer-events-none select-none hidden sm:block font-mono text-[13px] leading-[1.65] opacity-[0.22] max-w-[650px] mx-auto -mt-2 pl-2 overflow-hidden"
        >
          <span className="text-[#df058d]">&lt;html</span>{' '}
          <span className="text-[#86efac]">lang=</span>
          <span className="text-[#fde047]">&quot;en&quot;</span>
          <span className="text-[#df058d]">&gt;</span>
          {'\n'}
          <span className="text-white/15">│ </span>
          <span className="text-[#df058d]">&lt;head&gt;</span>
          {'\n'}
          <span className="text-white/15">│ │ </span>
          <span className="text-[#df058d]">&lt;meta</span>{' '}
          <span className="text-[#86efac]">name=</span>
          <span className="text-[#fde047]">&quot;viewport&quot;</span>{' '}
          <span className="text-[#86efac]">content=</span>
          <span className="text-[#fde047]">&quot;width=device-width, initial-scale=1.0&quot;</span>
          <span className="text-[#df058d]">&gt;</span>
          {'\n'}
          <span className="text-white/15">│ │ </span>
          <span className="text-[#df058d]">&lt;title&gt;</span>
          <span className="text-white/75">What do I do</span>
          <span className="text-[#df058d]">&lt;/title&gt;</span>
          {'\n'}
          <span className="text-white/15">│ </span>
          <span className="text-[#df058d]">&lt;/head&gt;</span>
          {'\n'}
          <span className="text-white/15">│ </span>
          <span className="text-[#df058d]">&lt;body&gt;</span>
          {'\n'}
          <span className="text-white/15">│ │ </span>
          <span className="text-[#df058d]">&lt;h1&gt;</span>
          <span className="text-white/75">Things I do to get a perfect background image</span>
          <span className="text-[#df058d]">&lt;/h1&gt;</span>
          {'\n'}
          <span className="text-white/15">│ │ </span>
          <span className="text-[#df058d]">&lt;p&gt;</span>
          {'\n'}
          <span className="text-white/15">│ │ │ </span>
          <span className="text-white/75">Maybe I should stop tinkering with VSCode settings</span>
          {'\n'}
          <span className="text-white/15">│ │ │ </span>
          <span className="text-white/75">just to take a screenshot of this dummy html code.</span>
          {'\n'}
          <span className="text-white/15">│ │ </span>
          <span className="text-[#df058d]">&lt;/p&gt;</span>
          {'\n'}
          <span className="text-white/15">│ │ </span>
          <span className="text-[#df058d]">&lt;span&gt;</span>
          {'\n'}
          <span className="text-white/15">│ │ │ </span>
          <span className="text-white/75">Oops, Almost forgot to say &quot;Hello World!&quot;!</span>
          {'\n'}
          <span className="text-white/15">│ │ </span>
          <span className="text-[#df058d]">&lt;/span&gt;</span>
          {'\n'}
          <span className="text-white/15">│ </span>
          <span className="text-[#df058d]">&lt;/body&gt;</span>
          {'\n'}
          <span className="text-[#df058d]">&lt;/html&gt;</span>
        </pre>
      </div>
    </section>
  );
};
