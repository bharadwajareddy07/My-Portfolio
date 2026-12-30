import React, { useState } from 'react';
import { FileDown, FileText } from 'lucide-react';
import { ResumeModal } from './ResumeModal';

export const ResumeBar: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section id="resume" className="py-6 sm:py-8 bg-[#FAF9F6] border-b border-[#E7E5E4]">
        <div className="section-container">
          <div className="bento-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base sm:text-lg font-semibold text-[#18181B]">
                Resume — Vanukuri Sai Bharadwaja Reddy
              </h2>
              <p className="text-xs text-[#78716C]">
                View interactively or download the PDF copy.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#18181B] hover:bg-[#292524] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume</span>
              </button>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-[#E7E5E4] hover:border-[#A8A29E] bg-[#FFFFFF] text-[#18181B] text-xs font-medium"
              >
                <FileDown className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ResumeModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};
