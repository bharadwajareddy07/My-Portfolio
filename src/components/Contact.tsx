import React, { useState } from 'react';
import { Award, Sparkles, Copy, Check, BadgeCheck, Users, Database, Zap } from 'lucide-react';
import { certificationsData } from '../data/certifications';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'v.s.bharadwajareddy@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="section-spacing">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Side — direct contact matching NikCodez */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-snug">
              Available for Software, RAG &amp; Full-Stack internships
            </h2>

            <p className="text-sm sm:text-base text-[#a1a1aa] leading-relaxed">
              Have an opportunity, project idea, or collaboration in mind? Send me an email or connect via my profiles below!
            </p>

            <div className="flex items-center gap-2 flex-wrap">
              <a
                href={`mailto:${email}`}
                className="text-sm sm:text-base font-medium text-white underline decoration-[#8be9fd] underline-offset-4 hover:text-[#8be9fd] transition-colors break-all"
              >
                {email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="p-1.5 rounded-md bg-white/[0.06] border border-white/10 text-[#9ca3af] hover:text-white cursor-pointer"
                aria-label="Copy email"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#8be9fd]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="font-mono text-xs text-[#9ca3af]">
              +91 9121006439
            </div>

            <div className="pt-2 flex flex-col items-start gap-2 font-mono text-sm">
              <a
                href="https://www.linkedin.com/in/sai-bharadwajareddy-vanukuri-34180038b/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#00ccff] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/bharadwajareddy07"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#00ccff] transition-colors"
              >
                GitHub
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#00ccff] transition-colors"
              >
                Resume PDF
              </a>
            </div>
          </div>

          {/* Right Side — Flush Square-Cornered Gradient Bento Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-0">
            {/* Tall Purple Card: Profile & Education */}
            <div className="sm:row-span-2 p-6 text-white bg-gradient-to-br from-[#8a2be2] to-[#aa5ff5] flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-full bg-white p-1.5 shadow-md flex items-center justify-center overflow-hidden">
                  <img
                    src="https://www.srkrec.ac.in/assets/images/logo/srkr-emblem.webp"
                    alt="SRKR Engineering College Emblem"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-sm leading-relaxed text-white/95">
                  B.Tech CSIT undergraduate focused on software development. Hands-on experience building web applications using Python, JavaScript, React, APIs, SQL, and end-to-end RAG workflows.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-lg text-white">CGPA 9.34 / 10</h4>
                <p className="text-xs text-white/85 mt-0.5">
                  Sagi Rama Krishnam Raju Engineering College, Andhra Pradesh, India
                </p>
              </div>
            </div>

            {/* Blue Card: Certifications */}
            <div className="p-6 text-white bg-gradient-to-br from-[#1e90ff] to-[#3b82f6] space-y-3.5">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shadow-sm">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h4 className="no-highlight font-bold text-base text-white">Certifications</h4>
              <ul className="space-y-2 text-xs text-white/95 leading-relaxed">
                {certificationsData.map((c) => (
                  <li key={c.id} className="flex items-start gap-2">
                    <BadgeCheck className="w-4 h-4 text-white/90 shrink-0 mt-0.5" />
                    <span>{c.title} — {c.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deep Purple Card: Impact */}
            <div className="p-6 text-white bg-gradient-to-br from-[#6800c9] to-[#8826e9] space-y-3.5">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shadow-sm">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h4 className="no-highlight font-bold text-base text-white">Key Metrics</h4>
              <ul className="space-y-2 text-xs text-white/95 leading-relaxed">
                <li className="flex items-start gap-2">
                  <Users className="w-4 h-4 text-white/90 shrink-0 mt-0.5" />
                  <span>4 user roles &amp; 5 KPIs unified in RoyalsMarine</span>
                </li>
                <li className="flex items-start gap-2">
                  <Database className="w-4 h-4 text-white/90 shrink-0 mt-0.5" />
                  <span>384-dim Qdrant cosine vector search</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="w-4 h-4 text-white/90 shrink-0 mt-0.5" />
                  <span>60.8% video size reduction on client site</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
