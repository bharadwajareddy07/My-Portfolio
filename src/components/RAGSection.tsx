import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const steps = [
  { id: 1, title: 'PDF Upload', tool: 'FastAPI', spec: 'Ingestion', desc: 'Uploaded PDFs enter through a FastAPI endpoint and are queued for asynchronous processing.' },
  { id: 2, title: 'Orchestration', tool: 'Inngest', spec: 'Async Jobs', desc: 'Event-driven background workflows decouple parsing and embedding so uploads stay resilient.' },
  { id: 3, title: 'Chunking', tool: 'LlamaIndex', spec: '500 / 200 tok', desc: 'Text is split into 500-token chunks with a 200-token overlap to preserve context across boundaries.' },
  { id: 4, title: 'Embeddings', tool: 'Vector Model', spec: '384-dim', desc: 'Each chunk becomes a 384-dimensional dense vector capturing semantic meaning.' },
  { id: 5, title: 'Vector Store', tool: 'Qdrant', spec: 'Indexed', desc: 'Vectors and metadata are stored in Qdrant for fast nearest-neighbor retrieval.' },
  { id: 6, title: 'Retrieval', tool: 'Qdrant Search', spec: 'Cosine', desc: 'Queries are embedded and matched against indexed chunks using cosine similarity.' },
  { id: 7, title: 'Inference', tool: 'Groq', spec: 'LLM', desc: 'Top retrieved passages augment the prompt for low-latency grounded generation.' },
  { id: 8, title: 'Response', tool: 'RAG API', spec: 'Grounded', desc: 'Returns accurate, source-anchored answers turning static PDFs into queryable knowledge.' },
];

export const RAGSection: React.FC = () => {
  const [active, setActive] = useState<number>(3);
  const current = steps.find((s) => s.id === active) || steps[0];

  return (
    <section id="rag" className="section-spacing bg-[#FAF9F6] border-b border-[#E7E5E4]">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-12">
          <div>
            <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
              05 / Architecture
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#18181B] mt-1.5">
              RAG PDF Pipeline
            </h2>
          </div>

          <a
            href="https://github.com/bharadwajareddy07/RAG"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-[#57534E] hover:text-[#18181B]"
          >
            <span>View Repository</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Compact 2x2 / 4-col Spec Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-[#E7E5E4] rounded-2xl overflow-hidden bg-[#FFFFFF] mb-5 divide-x divide-y md:divide-y-0 divide-[#E7E5E4]">
          {[
            ['500 tok', 'Chunk Size'],
            ['200 tok', 'Overlap'],
            ['384-dim', 'Embeddings'],
            ['Cosine', 'Similarity'],
          ].map(([val, label]) => (
            <div key={label} className="p-3.5 sm:p-5">
              <div className="font-display text-lg sm:text-xl font-bold text-[#18181B]">{val}</div>
              <div className="text-[10px] sm:text-[11px] font-mono text-[#78716C] mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Horizontally scrollable stage bar on mobile */}
        <div className="bento-card overflow-hidden">
          <div className="flex overflow-x-auto no-scrollbar lg:grid lg:grid-cols-8 border-b border-[#E7E5E4]">
            {steps.map((step) => {
              const isSelected = active === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActive(step.id)}
                  className={`min-w-[108px] lg:min-w-0 shrink-0 p-3.5 sm:p-4 text-left border-r last:border-r-0 border-[#E7E5E4] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F4F2EE] text-[#18181B]'
                      : 'text-[#78716C] hover:text-[#44403C] hover:bg-[#F5F3EF]'
                  }`}
                >
                  <div className={`text-[10px] font-mono mb-1 ${isSelected ? 'text-[#EA580C]' : ''}`}>
                    0{step.id}
                  </div>
                  <div className="text-xs font-medium leading-tight whitespace-nowrap">{step.title}</div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-mono">
                  <span className="text-[#EA580C]">Stage 0{current.id}</span>
                  <span className="text-[#D6D3D1]">/</span>
                  <span className="text-[#18181B]">{current.tool}</span>
                  <span className="text-[#D6D3D1]">/</span>
                  <span className="text-[#78716C]">{current.spec}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#18181B]">
                  {current.title}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {current.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActive((prev) => (prev % steps.length) + 1)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-2 rounded-full border border-[#E7E5E4] hover:border-[#A8A29E] text-xs font-mono text-[#18181B] shrink-0 cursor-pointer"
              >
                <span>Next Stage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
