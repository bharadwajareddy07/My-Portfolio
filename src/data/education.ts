export interface EducationItem {
  degree: string;
  fieldOfStudy: string;
  institution: string;
  location: string;
  cgpa: string;
  relevantFocus: string[];
  highlights: string[];
}

export const educationData: EducationItem[] = [
  {
    degree: 'B.Tech in Computer Science and Information Technology (CSIT)',
    fieldOfStudy: 'Computer Science and Information Technology',
    institution: 'Sagi Rama Krishnam Raju Engineering College',
    location: 'Andhra Pradesh, India',
    cgpa: '9.34 / 10',
    relevantFocus: [
      'Software Engineering',
      'RAG & LLM Workflows',
      'Full-Stack Development',
      'APIs & Databases'
    ],
    highlights: [
      'Maintaining a strong academic record with a 9.34 / 10 CGPA.',
      'Hands-on experience building full-stack web applications using Python, JavaScript, React, APIs, and SQL.',
      'Actively seeking Software Engineering, RAG, and Full-Stack Development internship opportunities.'
    ]
  }
];
