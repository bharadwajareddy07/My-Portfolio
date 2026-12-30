import React from 'react';
import { educationData } from '../data/education';
import { certificationsData } from '../data/certifications';

export const Education: React.FC = () => {
  const edu = educationData[0];

  return (
    <section id="education" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="mb-5">
          <span className="text-[11px] font-mono text-[#EA580C] tracking-wider uppercase">
            05 / Background
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B] mt-0.5">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4">
          {/* Education Card */}
          <div className="lg:col-span-7 bento-card p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono text-[#78716C]">{edu.location}</div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#18181B] mt-0.5">
                  {edu.degree}
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] mt-0.5">{edu.institution}</p>
              </div>
              <div className="shrink-0 sm:text-right">
                <div className="text-[10px] font-mono uppercase text-[#78716C]">CGPA</div>
                <div className="font-display text-2xl font-bold text-[#C2410C]">{edu.cgpa}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {edu.relevantFocus.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-0.5 rounded-full bg-[#F4F2EE] border border-[#E7E5E4] text-[11px] font-mono text-[#292524]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Certifications Card */}
          <div id="certifications" className="lg:col-span-5 bento-card p-4 sm:p-6 divide-y divide-[#E7E5E4]">
            {certificationsData.map((cert) => (
              <div key={cert.id} className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-[#18181B] leading-snug">
                    {cert.title}
                  </div>
                  <div className="text-[11px] font-mono text-[#78716C]">
                    {cert.issuer}
                  </div>
                </div>
                <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#EA580C]/10 text-[10px] font-mono text-[#C2410C]">
                  {cert.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
