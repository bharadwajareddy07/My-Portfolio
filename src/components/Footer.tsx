import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF9F6] border-t border-[#E7E5E4] py-8">
      <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#78716C]">
        <div>
          &copy; {new Date().getFullYear()} Vanukuri Sai Bharadwaja Reddy
        </div>
        <div className="flex items-center gap-5">
          <span>React 19 &bull; TypeScript &bull; Tailwind CSS</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#18181B] cursor-pointer"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
