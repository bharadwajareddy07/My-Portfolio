import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, FileDown, Phone, Mail, Github, Linkedin, Briefcase, GraduationCap, Award, Layers } from 'lucide-react';
import { experienceData } from '../data/experience';
import { projectsData } from '../data/projects';
import { educationData } from '../data/education';
import { certificationsData } from '../data/certifications';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl bg-[#0D1321] border border-[#1E293B] shadow-2xl flex flex-col z-10 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E293B] bg-[#070B14]/90 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00D4FF] shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-[#F8FAFC] truncate">
                  Vanukuri Sai Bharadwaja Reddy — Resume
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2F6BFF] hover:bg-[#2557D6] text-white text-xs font-semibold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#131B2E] border border-[#1E293B] hover:border-[#2F6BFF]/40 text-[#F8FAFC] text-xs font-medium"
                >
                  <FileDown className="w-3.5 h-3.5 text-[#00D4FF]" />
                  <span>PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-lg bg-[#131B2E] border border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-5 sm:p-8 space-y-6 text-sm text-[#94A3B8]">
              <div className="pb-5 border-b border-[#1E293B]">
                <h2 className="text-2xl font-extrabold text-[#F8FAFC]">
                  Vanukuri Sai Bharadwaja Reddy
                </h2>
                <div className="flex flex-wrap gap-3 mt-2 text-xs font-mono">
                  <span className="inline-flex items-center gap-1 text-[#F8FAFC]">
                    <Phone className="w-3.5 h-3.5 text-[#00D4FF]" /> +91 9121006439
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#F8FAFC]">
                    <Mail className="w-3.5 h-3.5 text-[#00D4FF]" /> v.s.bharadwajareddy@gmail.com
                  </span>
                  <a href="https://github.com/bharadwajareddy07" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#00D4FF]">
                    <Github className="w-3.5 h-3.5" /> github.com/bharadwajareddy07
                  </a>
                  <a href="https://www.linkedin.com/in/sai-bharadwajareddy-vanukuri-34180038b/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#00D4FF]">
                    <Linkedin className="w-3.5 h-3.5" /> linkedin.com/in/sai-bharadwajareddy-vanukuri
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-1.5">
                  Professional Summary
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed">
                  B.Tech CSIT undergraduate (GPA 9.34/10) focused on software development. Hands-on experience building web applications using Python, JavaScript, React, APIs and SQL. Interested in Software Engineering, RAG, and Full-Stack Development internship opportunities.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-2">
                  Technical Skills
                </h4>
                <div className="space-y-1 text-xs">
                  <p><span className="text-[#F8FAFC] font-semibold">Programming Languages:</span> Python, C, SQL</p>
                  <p><span className="text-[#F8FAFC] font-semibold">RAG:</span> RAG Workflows, LLM Workflows</p>
                  <p><span className="text-[#F8FAFC] font-semibold">Data, Web &amp; Tools:</span> HTML5, CSS, Node.js, FastAPI, Streamlit, React, Git, GitHub</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-2 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" /> Experience
                </h4>
                <div className="space-y-3">
                  {experienceData.map((exp) => (
                    <div key={exp.id} className="p-3.5 rounded-xl bg-[#070B14] border border-[#1E293B]">
                      <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                        <span className="font-bold text-[#F8FAFC] text-xs sm:text-sm">
                          {exp.role} | <span className="text-[#00D4FF]">{exp.company}</span>
                        </span>
                        <span className="text-[11px] font-mono text-[#64748B]">{exp.period}</span>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs leading-relaxed">
                        {exp.highlights.map((h) => <li key={h}>{h}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" /> Projects
                </h4>
                <div className="space-y-2">
                  {projectsData.map((proj) => (
                    <div key={proj.id} className="p-3 rounded-xl bg-[#070B14] border border-[#1E293B]">
                      <div className="text-xs font-bold text-[#F8FAFC]">
                        {proj.title} — <span className="text-[#38BDF8] font-normal">{proj.subtitle}</span>
                      </div>
                      <p className="text-[11px] mt-1 leading-relaxed">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#070B14] border border-[#1E293B]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-1.5 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" /> Education
                  </h4>
                  <div className="text-xs font-bold text-[#F8FAFC]">{educationData[0].degree}</div>
                  <div className="text-[11px] mt-0.5">{educationData[0].institution}</div>
                  <div className="text-[11px] font-mono text-[#00D4FF] mt-1">CGPA: {educationData[0].cgpa}</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#070B14] border border-[#1E293B]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#38BDF8] font-bold mb-1.5 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" /> Certifications
                  </h4>
                  <ul className="space-y-1 text-[11px]">
                    {certificationsData.map((cert) => (
                      <li key={cert.id}>&bull; <span className="text-[#F8FAFC]">{cert.title}</span> – {cert.issuer}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
