import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Layers,
  Sparkles,
  Cpu,
  Database,
  Search,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Github,
  Zap
} from 'lucide-react';

interface RAGStep {
  id: number;
  title: string;
  shortDesc: string;
  fullDesc: string;
  spec: string;
  tool: string;
  icon: React.ElementType;
}

const ragSteps: RAGStep[] = [
  {
    id: 1,
    title: 'PDF Upload',
    shortDesc: 'Ingestion Endpoint',
    fullDesc: 'Uploaded PDF documents enter through a FastAPI backend endpoint and are queued for reliable, asynchronous document processing.',
    spec: 'PDF → Text Stream',
    tool: 'FastAPI',
    icon: FileText
  },
  {
    id: 2,
    title: 'Orchestration',
    shortDesc: 'Background Jobs',
    fullDesc: 'Event-driven background workflows decouple PDF parsing and embedding generation so uploads remain responsive even for large documents.',
    spec: 'Async Pipeline',
    tool: 'Inngest',
    icon: Zap
  },
  {
    id: 3,
    title: 'Chunking',
    shortDesc: '500-Token Splits',
    fullDesc: 'Documents are segmented into 500-token chunks with a 200-token overlap using LlamaIndex, preserving contextual continuity across boundaries.',
    spec: '500 tok / 200 overlap',
    tool: 'LlamaIndex',
    icon: Layers
  },
  {
    id: 4,
    title: 'Embeddings',
    shortDesc: '384-Dim Vectors',
    fullDesc: 'Each chunk is converted into a dense 384-dimensional numerical vector capturing semantic meaning for accurate similarity matching.',
    spec: '384-dimensional',
    tool: 'Embedding Model',
    icon: Sparkles
  },
  {
    id: 5,
    title: 'Vector Store',
    shortDesc: 'Qdrant Indexing',
    fullDesc: 'Vectors and document metadata are stored and indexed in Qdrant for fast nearest-neighbor retrieval across uploaded PDFs.',
    spec: 'Indexed Vectors',
    tool: 'Qdrant',
    icon: Database
  },
  {
    id: 6,
    title: 'Retrieval',
    shortDesc: 'Cosine Similarity',
    fullDesc: 'Incoming user queries are embedded and matched against Qdrant vectors using cosine similarity to surface the most relevant source chunks.',
    spec: 'Cosine Distance',
    tool: 'Qdrant Search',
    icon: Search
  },
  {
    id: 7,
    title: 'Inference',
    shortDesc: 'Groq LLM Synthesis',
    fullDesc: 'Top retrieved passages augment the user prompt and are sent to Groq for low-latency, context-grounded natural language generation.',
    spec: 'Grounded Prompt',
    tool: 'Groq',
    icon: Cpu
  },
  {
    id: 8,
    title: 'Response',
    shortDesc: 'Queryable Knowledge',
    fullDesc: 'Users receive accurate, concise answers strictly anchored in their uploaded PDF documents—turning static files into queryable knowledge.',
    spec: 'Source Grounded',
    tool: 'RAG API',
    icon: MessageSquare
  }
];

const ragSpecs = [
  { label: 'Chunk Size', value: '500 Tokens' },
  { label: 'Chunk Overlap', value: '200 Tokens' },
  { label: 'Embedding Dim', value: '384-dim' },
  { label: 'Similarity Metric', value: 'Cosine' },
];

export const RAGSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(3);
  const currentStep = ragSteps.find((s) => s.id === activeStep) || ragSteps[0];

  return (
    <section id="rag" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#070B14] overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#2F6BFF]/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#00D4FF]/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1321] border border-[#1E293B] text-xs font-mono text-[#00D4FF] mb-3">
            <span>&lt;rag pdf analyzer /&gt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC]">
            RAG Architecture in Production
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8] max-w-2xl leading-relaxed">
            Interactive breakdown of my <span className="text-[#F8FAFC] font-medium">RAG PDF Analyzer</span> built with Python, FastAPI, LlamaIndex, Qdrant, Groq, and Inngest.
          </p>
          <div className="w-12 h-1 bg-[#2F6BFF] rounded-full mt-4" />
        </motion.div>

        {/* Key Technical Specs Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {ragSpecs.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-[#0D1321] border border-[#1E293B] p-4 text-center"
            >
              <div className="text-lg sm:text-xl font-bold font-mono text-[#00D4FF]">
                {item.value}
              </div>
              <div className="text-[11px] text-[#94A3B8] mt-0.5 uppercase font-mono tracking-wider">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Pipeline Card */}
        <div className="rounded-3xl bg-[#0D1321] border border-[#1E293B] p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1E293B]/80 mb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                End-to-End Document Intelligence
              </span>
              <h3 className="text-lg font-bold text-[#F8FAFC] mt-0.5">
                8-Stage RAG PDF Pipeline
              </h3>
            </div>
            <a
              href="https://github.com/bharadwajareddy07/RAG"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#F8FAFC] bg-[#131B2E] hover:bg-[#1E293B] px-3.5 py-2 rounded-xl border border-[#2F6BFF]/35 transition-colors w-fit"
            >
              <Github className="w-3.5 h-3.5 text-[#00D4FF]" />
              <span>View RAG Repository</span>
            </a>
          </div>

          {/* Stepper Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 mb-8">
            {ragSteps.map((step) => {
              const isActive = activeStep === step.id;
              const Icon = step.icon;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStep(step.id)}
                  className={`p-3 rounded-2xl text-left border transition-all relative flex flex-col justify-between min-h-[112px] cursor-pointer ${
                    isActive
                      ? 'bg-[#131B2E] border-[#2F6BFF] shadow-lg shadow-[#2F6BFF]/20 ring-1 ring-[#2F6BFF]'
                      : 'bg-[#070B14] border-[#1E293B] hover:border-[#2F6BFF]/40'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="text-[10px] font-mono text-[#64748B]">0{step.id}</span>
                    <Icon className="w-4 h-4" style={{ color: isActive ? '#00D4FF' : '#94A3B8' }} />
                  </div>
                  <div>
                    <div className={`text-xs font-bold leading-tight ${isActive ? 'text-[#00D4FF]' : 'text-[#F8FAFC]'}`}>
                      {step.title}
                    </div>
                    <div className="text-[10px] text-[#64748B] font-mono mt-0.5 truncate">
                      {step.tool}
                    </div>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="activeRAGBar"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#00D4FF] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-[#070B14] border border-[#1E293B] p-6 sm:p-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-md bg-[#131B2E] border border-[#2F6BFF]/40 text-xs font-mono text-[#00D4FF]">
                      Stage 0{currentStep.id} &bull; {currentStep.tool}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#0D1321] border border-[#1E293B] text-[11px] font-mono text-[#94A3B8]">
                      {currentStep.spec}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-[#F8FAFC]">
                    {currentStep.title} — {currentStep.shortDesc}
                  </h4>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                    {currentStep.fullDesc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev % ragSteps.length) + 1)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#131B2E] hover:bg-[#1E293B] text-[#F8FAFC] text-xs font-medium border border-[#1E293B] hover:border-[#2F6BFF]/40 transition-colors shrink-0 cursor-pointer"
                >
                  <span>Next Stage ({activeStep === 8 ? '01' : `0${activeStep + 1}`})</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00D4FF]" />
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-[#1E293B]/80 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#64748B]">
                <div className="flex items-center gap-2 text-[#94A3B8]">
                  <CheckCircle2 className="w-4 h-4 text-[#2F6BFF]" />
                  <span>Python &bull; FastAPI &bull; LlamaIndex &bull; Qdrant &bull; Groq &bull; Inngest</span>
                </div>
                <span className="text-[#00D4FF]">500-token chunks &bull; 200-token overlap</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
