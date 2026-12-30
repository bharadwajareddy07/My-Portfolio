export interface SkillItem {
  name: string;
  tag: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    description: 'Core languages used for software development, backend APIs, problem solving, and relational databases.',
    iconName: 'Code2',
    skills: [
      { name: 'Python', tag: 'Backend & RAG', description: 'APIs, FastAPI services, document processing, and RAG pipelines' },
      { name: 'C', tag: 'Systems', description: 'Core programming fundamentals, pointers, and algorithmic logic' },
      { name: 'SQL', tag: 'Database', description: 'Relational data modeling, queries, and operational reporting' },
      { name: 'JavaScript', tag: 'Web', description: 'Interactive frontend apps, PWAs, async workflows, and DOM logic' }
    ]
  },
  {
    id: 'rag-llm',
    title: 'RAG & LLM Workflows',
    description: 'End-to-end Retrieval-Augmented Generation pipelines for grounded, document-intelligence applications.',
    iconName: 'Cpu',
    skills: [
      { name: 'RAG Workflows', tag: 'Core Focus', description: '500-token chunking, 200-token overlap, and context-grounded QA' },
      { name: 'LLM Workflows', tag: 'Orchestration', description: 'Prompt augmentation and fast inference pipelines with Groq' },
      { name: 'LlamaIndex & Qdrant', tag: 'Vector Stack', description: '384-dimensional embeddings and cosine similarity vector search' },
      { name: 'Inngest', tag: 'Async Jobs', description: 'Event-driven background orchestration for document ingestion' }
    ]
  },
  {
    id: 'data-web-tools',
    title: 'Data, Web & Tools',
    description: 'Modern web frameworks, API servers, data tooling, and version control used across production projects.',
    iconName: 'Layout',
    skills: [
      { name: 'React', tag: 'Frontend', description: 'Component-driven UIs, React 19, TypeScript, and Tailwind CSS' },
      { name: 'HTML5 & CSS', tag: 'Web Core', description: 'Semantic markup, responsive layouts, and accessible styling' },
      { name: 'FastAPI & Node.js', tag: 'APIs & Runtime', description: 'RESTful backend services, API integration, and JS runtime' },
      { name: 'Streamlit', tag: 'Data Apps', description: 'Rapid interactive web interfaces for Python and AI workflows' },
      { name: 'Git & GitHub', tag: 'Version Control', description: 'Source control, collaboration, repositories, and deployment' }
    ]
  }
];
