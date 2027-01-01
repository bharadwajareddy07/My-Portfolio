import React, { useState } from 'react';
import { Copy, Check, BadgeCheck, Users, Database, Zap } from 'lucide-react';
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
    <section id="contact" className="w-full pt-12 sm:pt-16 pb-0">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Side — larger typography, generous padding */}
        <div className="lg:col-span-5 px-5 sm:px-10 lg:pl-16 lg:pr-12 py-10 lg:py-16 flex flex-col justify-center space-y-5 sm:space-y-6">
          <h2 className="text-[1.95rem] sm:text-5xl xl:text-[3.3rem] font-bold tracking-tight text-white leading-[1.12]">
            Available for Full-Stack internships
          </h2>

          <p className="text-base sm:text-lg text-[#a1a1aa] leading-relaxed max-w-lg">
            Have an opportunity, project idea, or collaboration in mind? Send me an email or connect via my profiles below!
          </p>

          <div className="flex items-center gap-3 flex-wrap">
            <a
              href={`mailto:${email}`}
              className="text-base sm:text-xl font-medium text-white underline decoration-[#8be9fd] underline-offset-4 hover:text-[#8be9fd] transition-colors break-all"
            >
              {email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="p-2 rounded-md bg-white/[0.06] border border-white/10 text-[#9ca3af] hover:text-white cursor-pointer"
              aria-label="Copy email"
            >
              {copied ? <Check className="w-4 h-4 text-[#8be9fd]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          <div className="font-mono text-sm sm:text-base text-[#9ca3af]">
            +91 9121006439
          </div>

          <div className="pt-2 flex flex-row sm:flex-col items-center sm:items-start gap-5 sm:gap-2.5 font-mono text-sm sm:text-lg">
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

        {/* Right Side — Edge-to-edge sharp stacked cards on MOBILE; flush square-cornered right-aligned grid on DESKTOP */}
        <div className="lg:col-span-7 flex flex-col gap-5 px-0 pb-[35vh] sm:pb-0 sm:grid sm:grid-cols-2 sm:gap-0 min-h-0 sm:min-h-[460px] lg:min-h-[515px]">
          {/* Tall Purple Card: Profile & Education */}
          <div className="sticky top-20 z-10 rounded-none shadow-[0_-10px_30px_rgba(0,0,0,0.4)] sm:static sm:shadow-none sm:row-span-2 p-5 sm:p-8 xl:p-9 text-white bg-gradient-to-br from-[#8a2be2] to-[#aa5ff5] flex flex-col justify-between gap-5 sm:gap-6">
            <div className="space-y-5">
              <div className="w-16 h-16 rounded-full bg-white p-1.5 shadow-md flex items-center justify-center overflow-hidden">
                <img
                  src="https://www.srkrec.ac.in/assets/images/logo/srkr-emblem.webp"
                  alt="SRKR Engineering College Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-sm sm:text-[15.5px] leading-relaxed text-white/95">
                B.Tech CSIT undergraduate focused on software development. Hands-on experience building web applications using Python, JavaScript, React, APIs, SQL, and end-to-end RAG workflows.
              </p>
            </div>
            <div>
              <h4 className="no-highlight font-bold text-xl sm:text-2xl text-white">CGPA 9.34 / 10</h4>
              <p className="text-xs sm:text-[13px] text-white/90 mt-1 leading-snug">
                Sagi Rama Krishnam Raju Engineering College, Andhra Pradesh, India
              </p>
            </div>
          </div>

          {/* Blue Card: Certifications */}
          <div className="sticky top-24 z-20 rounded-none shadow-[0_-10px_30px_rgba(0,0,0,0.4)] sm:static sm:shadow-none p-5 sm:p-8 text-white bg-gradient-to-br from-[#1e90ff] to-[#3b82f6] flex flex-col justify-center space-y-3 sm:space-y-3.5">
            <div className="w-14 h-14 rounded-full bg-white p-1 flex items-center justify-center shadow-md overflow-hidden">
              <img
                src="https://img.magnific.com/free-vector/verified-ribbon-check-mark-green_78370-6057.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Verified Certifications Badge"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <h4 className="no-highlight font-bold text-lg text-white">Certifications</h4>
            <ul className="space-y-2 text-[13px] text-white/95 leading-relaxed">
              {certificationsData.map((c) => (
                <li key={c.id} className="flex items-start gap-2">
                  <BadgeCheck className="w-4 h-4 text-white/90 shrink-0 mt-0.5" />
                  <span>{c.title} — {c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Deep Purple Card: Impact */}
          <div className="sticky top-28 z-30 rounded-none shadow-[0_-10px_30px_rgba(0,0,0,0.4)] sm:static sm:shadow-none p-5 sm:p-8 text-white bg-gradient-to-br from-[#6800c9] to-[#8826e9] flex flex-col justify-center space-y-3 sm:space-y-3.5">
            <div className="w-14 h-14 rounded-full bg-white p-1 flex items-center justify-center shadow-md overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMR2oUuqLTngiwRPLWfjUcroEvMKVB36HIpA5E2kHa32cQoJBVDJNSXcMY&s=10"
                alt="Key Metrics Symbol"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <h4 className="no-highlight font-bold text-lg text-white">Key Metrics</h4>
            <ul className="space-y-2 text-[13px] text-white/95 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-white/90 shrink-0 mt-0.5" />
                <span>4 user roles &amp; 5 KPIs unified in RoyalsMarine</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Database className="w-4 h-4 text-white/90 shrink-0 mt-0.5" />
                <span>384-dim Qdrant cosine vector search</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Zap className="w-4 h-4 text-white/90 shrink-0 mt-0.5" />
                <span>60.8% video size reduction on client site</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
