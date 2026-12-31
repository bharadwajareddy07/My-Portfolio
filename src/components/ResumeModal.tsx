import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileDown, ExternalLink } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-5xl h-[92svh] rounded-2xl bg-[#141418] border border-white/15 flex flex-col overflow-hidden z-10 shadow-2xl"
          >
            {/* Header Toolbar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0d0d0d] shrink-0 gap-3">
              <span className="font-mono text-xs sm:text-sm text-[#8be9fd] truncate">
                resume.pdf
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-white hover:border-[#8be9fd] text-xs font-medium transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#8be9fd]" />
                  <span className="hidden sm:inline">Open</span>
                </a>
                <a
                  href="/resume.pdf"
                  download="Vanukuri_Sai_Bharadwaja_Reddy_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#7c5cff] hover:bg-[#6a48f5] text-white text-xs font-semibold transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 rounded-full border border-white/15 text-[#9ca3af] hover:text-white cursor-pointer"
                  aria-label="Close resume modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actual PDF Viewer — preserves 100% original alignment & formatting */}
            <div className="flex-1 w-full bg-[#1f2937] overflow-hidden">
              <object
                data="/resume.pdf#view=FitH"
                type="application/pdf"
                className="w-full h-full"
                aria-label="Vanukuri Sai Bharadwaja Reddy Resume"
              >
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-4 bg-[#141418]">
                  <p className="text-sm text-[#e4e4e7] max-w-md">
                    Your browser cannot display the PDF inline. Open or download it below to view the exact formatting.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 text-white text-xs font-medium"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#8be9fd]" />
                      <span>Open Resume PDF</span>
                    </a>
                    <a
                      href="/resume.pdf"
                      download="Vanukuri_Sai_Bharadwaja_Reddy_Resume.pdf"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7c5cff] text-white text-xs font-semibold"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </object>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
