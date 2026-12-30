import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileDown,
  Printer,
  Phone,
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  GraduationCap,
  Briefcase,
  Award,
  Layers,
  Code2
} from 'lucide-react';
import { experienceData } from '../data/experience';
import { projectsData } from '../data/projects';
import { educationData } from '../data/education';
import { certificationsData } from '../data/certifications';

export const ResumeSection: React.FC = () => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const phone = '+91 9121006439';
  const email = 'v.s.bharadwajareddy@gmail.com';
  const githubUrl = 'https://github.com/bharadwajareddy07';
  const linkedinUrl = 'https://www.linkedin.com/in/sai-bharadwajareddy-vanukuri-34180038b/';

  const handleCopy = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070B14] overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#2F6BFF]/10 via-[#00D4FF]/10 to-[#2F6BFF]/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1321] border border-[#1E293B] text-xs font-mono text-[#00D4FF] mb-3">
            <span>&lt;resume /&gt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Interactive Resume
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-xl">
            Recruiter-friendly summary aligned with my latest resume. Print cleanly or open the PDF copy.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2F6BFF] hover:bg-[#2557D6] text-white text-xs font-semibold transition-colors shadow-lg shadow-[#2F6BFF]/25 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D1321] hover:bg-[#131B2E] border border-[#1E293B] hover:border-[#2F6BFF]/45 text-[#F8FAFC] text-xs font-medium transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#00D4FF]" />
              <span>Open Resume PDF</span>
            </a>
          </div>
        </motion.div>

        {/* Printable Resume Card */}
        <div
          id="printable-resume"
          className="rounded-3xl bg-[#0D1321] border border-[#1E293B] p-6 sm:p-10 shadow-2xl space-y-8"
        >
          {/* Top Identity */}
          <div className="pb-6 border-b border-[#1E293B] flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC]">
                Vanukuri Sai Bharadwaja Reddy
              </h3>
              <p className="text-sm font-mono text-[#00D4FF] mt-1">
                Software Developer @ RoyalsMarine &bull; B.Tech CSIT (CGPA 9.34/10)
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleCopy(phone, 'phone')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070B14] border border-[#1E293B] text-[#F8FAFC] hover:border-[#2F6BFF]/40 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>{phone}</span>
                {copiedPhone ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#64748B]" />}
              </button>
              <button
                type="button"
                onClick={() => handleCopy(email, 'email')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070B14] border border-[#1E293B] text-[#F8FAFC] hover:border-[#2F6BFF]/40 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>{email}</span>
                {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-[#64748B]" />}
              </button>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070B14] border border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC]"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070B14] border border-[#1E293B] text-[#94A3B8] hover:text-[#00D4FF]"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-2">
              Professional Summary
            </h4>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              B.Tech CSIT undergraduate (GPA 9.34/10) focused on software development. Hands-on experience building web applications using Python, JavaScript, React, APIs and SQL. Interested in Software Engineering, RAG, and Full-Stack Development internship opportunities.
            </p>
          </div>

          {/* Skills */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-3 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" />
              <span>Technical Skills</span>
            </h4>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-[#070B14] border border-[#1E293B]">
                <span className="font-semibold text-[#F8FAFC]">Programming Languages: </span>
                <span className="text-[#94A3B8]">Python, C, SQL</span>
              </div>
              <div className="p-3 rounded-xl bg-[#070B14] border border-[#1E293B]">
                <span className="font-semibold text-[#F8FAFC]">RAG: </span>
                <span className="text-[#94A3B8]">RAG Workflows, LLM Workflows</span>
              </div>
              <div className="p-3 rounded-xl bg-[#070B14] border border-[#1E293B]">
                <span className="font-semibold text-[#F8FAFC]">Data, Web &amp; Tools: </span>
                <span className="text-[#94A3B8]">HTML5, CSS, Node.js, FastAPI, Streamlit, React, Git, GitHub</span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-3 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Experience</span>
            </h4>
            <div className="space-y-4">
              {experienceData.map((exp) => (
                <div key={exp.id} className="p-4 rounded-2xl bg-[#070B14] border border-[#1E293B]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <div className="text-sm font-bold text-[#F8FAFC]">
                      {exp.role} <span className="text-[#64748B]">|</span>{' '}
                      <span className="text-[#00D4FF]">{exp.company}</span>
                    </div>
                    <span className="text-xs font-mono text-[#94A3B8]">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-[#94A3B8] leading-relaxed">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-3 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Projects</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {projectsData.map((proj) => (
                <div key={proj.id} className="p-4 rounded-2xl bg-[#070B14] border border-[#1E293B]">
                  <div className="text-sm font-bold text-[#F8FAFC]">
                    {proj.title}
                  </div>
                  <div className="text-[11px] font-mono text-[#00D4FF] mb-1.5">
                    {proj.subtitle}
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-2">
                    {proj.description}
                  </p>
                  <div className="text-[10px] font-mono text-[#64748B]">
                    {proj.technologies.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#070B14] border border-[#1E293B]">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-2 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education</span>
              </h4>
              {educationData.map((edu) => (
                <div key={edu.degree}>
                  <div className="text-sm font-bold text-[#F8FAFC]">{edu.degree}</div>
                  <div className="text-xs text-[#94A3B8] mt-1">{edu.institution}</div>
                  <div className="text-xs text-[#94A3B8]">{edu.location}</div>
                  <div className="text-xs font-mono text-[#00D4FF] mt-1.5 font-semibold">
                    CGPA: {edu.cgpa}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#070B14] border border-[#1E293B]">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-2 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Achievements &amp; Certifications</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-[#94A3B8]">
                {certificationsData.map((cert) => (
                  <li key={cert.id} className="flex items-start gap-2">
                    <span className="text-[#00D4FF]">&bull;</span>
                    <span>
                      <span className="text-[#F8FAFC] font-medium">{cert.title}</span> – {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
