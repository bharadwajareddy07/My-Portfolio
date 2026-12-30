export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'AI / RAG' | 'Programming' | 'Frontend';
  badge: string;
  description: string;
  skillsLearned: string[];
}

export const certificationsData: CertificationItem[] = [
  {
    id: 'scaler-llm-rag',
    title: 'LLM & RAG (Skill Up Certification)',
    issuer: 'Scaler',
    category: 'AI / RAG',
    badge: 'Certified',
    description:
      'Focused certification covering Large Language Models, Retrieval-Augmented Generation workflows, embeddings, and vector search fundamentals.',
    skillsLearned: ['LLM Workflows', 'RAG Architecture', 'Embeddings', 'Vector Search']
  },
  {
    id: 'letsupgrade-python',
    title: 'Python',
    issuer: 'LetsUpgrade',
    category: 'Programming',
    badge: 'Certified',
    description:
      'Practical training in Python programming covering core syntax, data structures, scripting, and application development.',
    skillsLearned: ['Python', 'Scripting', 'Data Structures', 'Problem Solving']
  },
  {
    id: 'letsupgrade-react',
    title: 'React',
    issuer: 'LetsUpgrade',
    category: 'Frontend',
    badge: 'Certified',
    description:
      'Hands-on certification in modern React development including reusable components, state management, and responsive UI patterns.',
    skillsLearned: ['React', 'Components', 'State Management', 'Modern UI']
  }
];
