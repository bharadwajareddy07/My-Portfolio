import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, FileDown } from 'lucide-react';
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-3xl max-h-[90vh] rounded-2xl bg-[#FFFFFF] border border-[#E7E5E4] flex flex-col overflow-hidden z-10"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7E5E4] bg-[#FAF9F6]">
              <span className="font-mono text-xs text-[#18181B] truncate">
                vanukuri_sai_bharadwaja_reddy.resume
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#18181B] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E7E5E4] text-[#18181B] text-xs font-medium"
                >
                  <FileDown className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full border border-[#E7E5E4] text-[#57534E] hover:text-[#18181B] cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-xs text-[#57534E]">
              <div className="pb-4 border-b border-[#E7E5E4]">
                <h2 className="font-display text-2xl font-bold text-[#18181B]">
                  Vanukuri Sai Bharadwaja Reddy
                </h2>
                <p className="font-mono text-[11px] text-[#78716C] mt-1">
                  +91 9121006439 &bull; v.s.bharadwajareddy@gmail.com &bull; github.com/bharadwajareddy07
                </p>
              </div>

              <div>
                <h4 className="font-mono uppercase text-[10px] tracking-wider text-[#EA580C] mb-1.5">Summary</h4>
                <p className="leading-relaxed">
                  B.Tech CSIT undergraduate (GPA 9.34/10) focused on software development. Hands-on experience building web applications using Python, JavaScript, React, APIs and SQL.
                </p>
              </div>

              <div>
                <h4 className="font-mono uppercase text-[10px] tracking-wider text-[#EA580C] mb-2">Experience</h4>
                <div className="space-y-3">
                  {experienceData.map((exp) => (
                    <div key={exp.id} className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E4]">
                      <div className="flex flex-wrap justify-between gap-1 text-[#18181B] font-semibold mb-1">
                        <span>{exp.role} | {exp.company}</span>
                        <span className="font-mono text-[10px] text-[#78716C]">{exp.period}</span>
                      </div>
                      <ul className="list-disc list-inside space-y-1">
                        {exp.highlights.map((h) => <li key={h}>{h}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono uppercase text-[10px] tracking-wider text-[#EA580C] mb-2">Projects</h4>
                <div className="space-y-2">
                  {projectsData.map((p) => (
                    <div key={p.id}>
                      <span className="text-[#18181B] font-semibold">{p.title}</span> — {p.description}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E7E5E4]">
                <div>
                  <h4 className="font-mono uppercase text-[10px] tracking-wider text-[#EA580C] mb-1">Education</h4>
                  <div className="text-[#18181B] font-semibold">{educationData[0].degree}</div>
                  <div>{educationData[0].institution}</div>
                  <div className="font-mono text-[#C2410C] mt-0.5">CGPA: {educationData[0].cgpa}</div>
                </div>
                <div>
                  <h4 className="font-mono uppercase text-[10px] tracking-wider text-[#EA580C] mb-1">Certifications</h4>
                  {certificationsData.map((c) => (
                    <div key={c.id}>&bull; {c.title} – {c.issuer}</div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
