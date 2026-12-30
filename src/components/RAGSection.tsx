import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const steps = [
  { id: 1, title: 'PDF Upload', tool: 'FastAPI', spec: 'Ingestion', desc: 'Uploaded PDFs enter through a FastAPI backend endpoint and are queued for reliable, asynchronous processing.' },
  { id: 2, title: 'Orchestration', tool: 'Inngest', spec: 'Async Jobs', desc: 'Event-driven background workflows decouple parsing and embedding so uploads stay fast and resilient.' },
  { id: 3, title: 'Chunking', tool: 'LlamaIndex', spec: '500 / 200 tok', desc: 'Text is split into 500-token chunks with a 200-token overlap to preserve contextual continuity across boundaries.' },
  { id: 4, title: 'Embeddings', tool: 'Vector Model', spec: '384-dim', desc: 'Each chunk is converted into a 384-dimensional dense vector representation capturing semantic meaning.' },
  { id: 5, title: 'Vector Store', tool: 'Qdrant', spec: 'Indexed', desc: 'Vectors and metadata are stored in Qdrant for fast nearest-neighbor retrieval across uploaded documents.' },
  { id: 6, title: 'Retrieval', tool: 'Qdrant Search', spec: 'Cosine', desc: 'User queries are embedded and matched against indexed chunks using cosine similarity.' },
  { id: 7, title: 'Inference', tool: 'Groq', spec: 'LLM Synthesis', desc: 'Top retrieved passages augment the prompt and are sent to Groq for low-latency grounded generation.' },
  { id: 8, title: 'Response', tool: 'RAG API', spec: 'Grounded', desc: 'Returns accurate, source-anchored answers turning static PDFs into queryable knowledge bases.' },
];

export const RAGSection: React.FC = () => {
  const [active, setActive] = useState<number>(3);
  const current = steps.find((s) => s.id === active) || steps[0];

  return (
    <section id="rag" className="py-24 bg-[#FAF9F6] border-b border-[#E7E5E4]/80">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-mono text-[#EA580C] tracking-wider uppercase">
              05 / Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] mt-2">
              RAG PDF Pipeline
            </h2>
          </div>

          <a
            href="https://github.com/bharadwajareddy07/RAG"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#57534E] hover:text-[#18181B]"
          >
            <span>github.com/bharadwajareddy07/RAG</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Spec strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-[#E7E5E4] rounded-2xl overflow-hidden bg-[#FFFFFF] mb-6 divide-y md:divide-y-0 md:divide-x divide-[#E7E5E4]">
          {[
            ['500 Tokens', 'Chunk Size'],
            ['200 Tokens', 'Overlap'],
            ['384-dim', 'Embeddings'],
            ['Cosine', 'Similarity Metric'],
          ].map(([val, label]) => (
            <div key={label} className="p-5">
              <div className="font-display text-xl font-bold text-[#18181B]">{val}</div>
              <div className="text-[11px] font-mono text-[#78716C] mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Interactive step selector */}
        <div className="bento-card overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border-b border-[#E7E5E4]">
            {steps.map((step) => {
              const isSelected = active === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActive(step.id)}
                  className={`p-4 text-left border-b sm:border-r last:border-r-0 border-[#E7E5E4] transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F4F2EE] text-[#18181B]'
                      : 'text-[#78716C] hover:text-[#44403C] hover:bg-[#F5F3EF]'
                  }`}
                >
                  <div className={`text-[10px] font-mono mb-1.5 ${isSelected ? 'text-[#EA580C]' : ''}`}>
                    0{step.id}
                  </div>
                  <div className="text-xs font-medium leading-tight">{step.title}</div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-[#EA580C]">Stage 0{current.id}</span>
                  <span className="text-[#D6D3D1]">/</span>
                  <span className="text-[#18181B]">{current.tool}</span>
                  <span className="text-[#D6D3D1]">/</span>
                  <span className="text-[#78716C]">{current.spec}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#18181B]">
                  {current.title}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {current.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActive((prev) => (prev % steps.length) + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E7E5E4] hover:border-[#A8A29E] text-xs font-mono text-[#18181B] shrink-0 cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
