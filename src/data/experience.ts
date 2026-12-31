export interface ExperienceItem {
  id: string;
  type: 'Industry Experience' | 'AI / RAG Engineering';
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  githubUrl?: string;
}

export const experienceData: ExperienceItem[] = [
  {
    id: 'royals-marine',
    type: 'Industry Experience',
    role: 'Developer',
    company: 'RoyalsMarine (Aquaculture Platform)',
    period: 'November 2026 – Present',
    summary:
      'Digitizing aquaculture operations through a centralized platform for farm management, pond records, and feed performance tracking.',
    highlights: [
      'Digitizing aquaculture operations through a centralized platform for farm management, pond records, and feed performance tracking.',
      'Connecting 4 user roles – Admin, ASM, Agent, and Dealer – through dedicated operational workflows.',
      'Integrating 5 aquaculture performance indicators – FCR, ABW, biomass, mortality, and harvest – into a unified monitoring system.',
      'Incorporating GPS-based farm visualization to connect geographical locations with digital farm records.'
    ],
    metrics: [
      { label: 'User Roles', value: '4' },
      { label: 'Core KPIs', value: '5' },
      { label: 'Mapping', value: 'GPS' }
    ],
    techStack: ['React', 'JavaScript', 'APIs', 'SQL', 'GPS Visualization', 'Role Workflows']
  },
  {
    id: 'rag-pdf-analyzer',
    type: 'AI / RAG Engineering',
    role: 'RAG PDF Analyzer',
    company: 'Document Intelligence System',
    period: 'End-to-End RAG Pipeline',
    summary:
      'Built a document intelligence application that transforms uploaded PDFs into queryable knowledge sources through an end-to-end Retrieval-Augmented Generation pipeline.',
    highlights: [
      'Built a document intelligence application that transforms uploaded PDFs into queryable knowledge sources through an end-to-end Retrieval-Augmented Generation pipeline.',
      'Engineered document processing with 500-token chunks and 200-token overlap to preserve contextual continuity.',
      'Integrated 384-dimensional embeddings with Qdrant vector search using cosine similarity.'
    ],
    metrics: [
      { label: 'Chunk Size', value: '500 tok' },
      { label: 'Overlap', value: '200 tok' },
      { label: 'Embeddings', value: '384-dim' }
    ],
    techStack: ['Python', 'FastAPI', 'LlamaIndex', 'Qdrant', 'Groq', 'Inngest'],
    githubUrl: 'https://github.com/bharadwajareddy07/RAG'
  }
];

export const practicalExperienceData = experienceData;
