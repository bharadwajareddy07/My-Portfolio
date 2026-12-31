import React, { useState } from 'react';
import { FileDown, Printer, Copy, Check } from 'lucide-react';
import { experienceData } from '../data/experience';
import { projectsData } from '../data/projects';
import { educationData } from '../data/education';
import { certificationsData } from '../data/certifications';

export const ResumeSection: React.FC = () => {
  const [copied, setCopied] = useState<'phone' | 'email' | null>(null);

  const phone = '+91 9121006439';
  const email = 'v.s.bharadwajareddy@gmail.com';

  const copy = (value: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(value);
    setCopied(type);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <section id="resume" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 no-print">
          <div>
            <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
              09 / Resume
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#18181B] mt-2">
              Curriculum Vitae
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#18181B] hover:bg-[#292524] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E7E5E4] hover:border-[#A8A29E] text-[#18181B] text-xs font-medium"
            >
              <FileDown className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        <div id="printable-resume" className="bento-card p-5 sm:p-8 lg:p-10 space-y-8">
          <div className="pb-6 border-b border-[#E7E5E4] flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-normal text-[#18181B]">
                Vanukuri Sai Bharadwaja Reddy
              </h3>
              <p className="text-xs font-mono text-[#C2410C] mt-1">
                Software Developer &bull; Developing RoyalsMarine &bull; B.Tech CSIT (9.34/10)
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => copy(phone, 'phone')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F2EE] border border-[#E7E5E4] text-[#18181B] cursor-pointer"
              >
                <span>{phone}</span>
                {copied === 'phone' ? <Check className="w-3 h-3 text-[#EA580C]" /> : <Copy className="w-3 h-3 text-[#78716C]" />}
              </button>
              <button
                type="button"
                onClick={() => copy(email, 'email')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F2EE] border border-[#E7E5E4] text-[#18181B] cursor-pointer"
              >
                <span className="truncate max-w-[200px] sm:max-w-none">{email}</span>
                {copied === 'email' ? <Check className="w-3 h-3 text-[#EA580C]" /> : <Copy className="w-3 h-3 text-[#78716C]" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#78716C]">Summary</h4>
            <p className="text-sm text-[#57534E] leading-relaxed">
              B.Tech CSIT undergraduate (GPA 9.34/10) focused on software development. Hands-on experience building web applications using Python, JavaScript, React, APIs and SQL. Interested in Software Engineering, RAG, and Full-Stack Development internship opportunities.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-[#57534E]">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#78716C] mb-2">Technical Skills</h4>
            <p><span className="text-[#18181B] font-medium">Programming Languages:</span> Python, C, SQL</p>
            <p><span className="text-[#18181B] font-medium">RAG:</span> RAG Workflows, LLM Workflows</p>
            <p><span className="text-[#18181B] font-medium">Data, Web &amp; Tools:</span> HTML5, CSS, Node.js, FastAPI, Streamlit, React, Git, GitHub</p>
          </div>

          <div className="space-y-4">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#78716C]">Experience</h4>
            {experienceData.map((exp) => (
              <div key={exp.id} className="space-y-1.5 pb-4 border-b border-[#E7E5E4]/60 last:border-b-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-semibold text-[#18181B]">
                    {exp.role} <span className="text-[#78716C]">|</span> {exp.company}
                  </div>
                  <span className="text-xs font-mono text-[#78716C]">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-[#57534E] leading-relaxed">
                  {exp.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#78716C]">Projects</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectsData.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                  <div className="text-sm font-semibold text-[#18181B]">{p.title}</div>
                  <div className="text-[11px] font-mono text-[#C2410C] mb-1">{p.subtitle}</div>
                  <p className="text-xs text-[#57534E] leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E7E5E4]">
            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#78716C] mb-2">Education</h4>
              <div className="text-sm font-semibold text-[#18181B]">{educationData[0].degree}</div>
              <div className="text-xs text-[#57534E] mt-0.5">{educationData[0].institution}</div>
              <div className="text-xs font-mono text-[#C2410C] mt-1">CGPA: {educationData[0].cgpa}</div>
            </div>
            <div>
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#78716C] mb-2">Certifications</h4>
              <ul className="space-y-1 text-xs text-[#57534E]">
                {certificationsData.map((c) => (
                  <li key={c.id}>&bull; <span className="text-[#18181B]">{c.title}</span> – {c.issuer}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
