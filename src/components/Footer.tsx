import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-6 sm:py-8 px-4 text-center font-mono text-[11px] sm:text-xs text-[#71717a] border-t border-white/[0.06]">
      <p>
        Copyright &copy; {new Date().getFullYear()}{' '}
        <span className="text-white">Bharadwaj</span>
        <span className="text-[#8be9fd]">.</span>
        <span className="text-[#7c5cff]">_</span> — All rights reserved.
      </p>
    </footer>
  );
};
