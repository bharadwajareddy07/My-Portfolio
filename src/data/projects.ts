export interface ProjectDetail {
  id: string;
  title: string;
  subtitle: string;
  category: 'Web Application' | 'Automation' | 'Client Project' | 'Portfolio';
  badge: string;
  accentColor: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string;
  technologies: string[];
  keyFeatures: string[];
  metrics?: { label: string; value: string }[];
  githubUrl: string;
  liveDemoUrl?: string;
}

export const projectsData: ProjectDetail[] = [
  {
    id: 'gitsprint',
    title: 'GitSprint',
    subtitle: 'Interactive Git Learning Platform',
    category: 'Web Application',
    badge: 'Offline-Capable PWA',
    accentColor: '#00D4FF',
    description:
      'Built an offline-capable Progressive Web App (PWA) featuring 20 interactive missions across a 10-module curriculum with browser-side data persistence via IndexedDB.',
    problem:
      'Beginners learning Git often struggle with abstract CLI commands without a fast, hands-on, distraction-free environment that works reliably offline.',
    solution:
      'Engineered an offline-capable Progressive Web App with 20 interactive missions organized into 10 progressive modules and powered by IndexedDB for instant local persistence.',
    architecture:
      'Progressive Web App (PWA) → Interactive Mission Engine (10 Modules / 20 Missions) → IndexedDB Browser-Side Persistence.',
    technologies: ['PWA', 'IndexedDB', 'JavaScript', 'HTML5', 'CSS'],
    keyFeatures: [
      'Offline-capable Progressive Web App (PWA)',
      '20 interactive Git missions',
      'Structured 10-module learning curriculum',
      'IndexedDB browser-side data persistence for fast response'
    ],
    metrics: [
      { label: 'Missions', value: '20' },
      { label: 'Modules', value: '10' },
      { label: 'Storage', value: 'IndexedDB' }
    ],
    githubUrl: 'https://github.com/bharadwajareddy07',
    liveDemoUrl: 'https://gitsprint-88w.pages.dev/'
  },
  {
    id: 'royals-aqua-lab',
    title: 'Royals Aqua Lab',
    subtitle: 'Water Analysis Calculator',
    category: 'Web Application',
    badge: 'Zero Backend',
    accentColor: '#2F6BFF',
    description:
      'Built a responsive, frontend-only application automating 5+ water-quality calculations with Excel data extraction and downloadable A4 PDF reports.',
    problem:
      'Aquaculture labs and field teams frequently calculate water-quality metrics manually from spreadsheets and format reports by hand, slowing down analysis.',
    solution:
      'Developed a responsive, frontend-only calculator combining SheetJS Excel extraction, automated computation for 5+ water-quality parameters, and jsPDF A4 report generation.',
    architecture:
      'React & Tailwind CSS UI → SheetJS Excel Data Extraction → Calculation Engine (5+ Metrics) → jsPDF Downloadable A4 Report.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'SheetJS', 'jsPDF'],
    keyFeatures: [
      'Automates 5+ water-quality calculations',
      'Integrated Excel data extraction with SheetJS',
      'Automated result computation and report generation',
      'Downloadable A4 PDF reports with zero backend or database dependencies'
    ],
    metrics: [
      { label: 'Calculations', value: '5+' },
      { label: 'Report Format', value: 'A4 PDF' },
      { label: 'Backend', value: 'Zero' }
    ],
    githubUrl: 'https://github.com/bharadwajareddy07',
    liveDemoUrl: 'https://royals-aqualab.pages.dev/'
  },
  {
    id: 'wedding-website',
    title: 'Wedding Website',
    subtitle: 'Client Project — Personalized Digital Invitation',
    category: 'Client Project',
    badge: 'Client Project',
    accentColor: '#38BDF8',
    description:
      'Built a personalized digital wedding invitation delivering an interactive experience for guests across India and the USA with a time-zone-aware countdown and optimized video assets.',
    problem:
      'Guests joining from India and the USA needed an engaging, fast-loading invitation that showed accurate event times regardless of location without heavy video buffering.',
    solution:
      'Created an interactive web experience featuring a time-zone-aware countdown that automatically adapts to each visitor’s local time and compressed video assets from 133.88 MB to 52.50 MB.',
    architecture:
      'HTML5 & CSS Responsive Layout → JavaScript Time-Zone-Aware Countdown → Optimized Video Asset Delivery (60.8% Smaller).',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Media Optimization'],
    keyFeatures: [
      'Personalized interactive digital wedding invitation',
      'Built for guests across India and the USA',
      'Time-zone-aware countdown adapting to local time',
      'Video assets optimized from 133.88 MB to 52.50 MB (60.8% reduction)'
    ],
    metrics: [
      { label: 'Size Reduction', value: '60.8%' },
      { label: 'Before', value: '133.88 MB' },
      { label: 'After', value: '52.50 MB' }
    ],
    githubUrl: 'https://github.com/bharadwajareddy07',
    liveDemoUrl: 'https://surya-shivani-wedding.vsb-07.workers.dev/'
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    subtitle: 'Automated Student Task Distribution',
    category: 'Automation',
    badge: 'n8n Automation',
    accentColor: '#00D4FF',
    description:
      'Built an end-to-end n8n automation workflow triggered by Google Form submissions to streamline student task distribution with Google Sheets and automated emails.',
    problem:
      'Manually matching form submissions to individual student records and dispatching personalized task assignments is repetitive and error-prone.',
    solution:
      'Engineered an end-to-end n8n automation triggered on Google Form submission that queries Google Sheets dynamically and sends personalized email notifications automatically.',
    architecture:
      'Google Form Submission Trigger → n8n Workflow Engine → Google Sheets Data Lookup → Automated Personalized Email Notification.',
    technologies: ['n8n', 'Google Forms', 'Google Sheets', 'Email Automation'],
    keyFeatures: [
      'End-to-end n8n workflow triggered by Google Form submissions',
      'Google Sheets as centralized data source for student details',
      'Dynamic fetching of individual student assignments',
      'Automated personalized email notifications'
    ],
    metrics: [
      { label: 'Trigger', value: 'Forms' },
      { label: 'Source', value: 'Sheets' },
      { label: 'Output', value: 'Email' }
    ],
    githubUrl: 'https://github.com/bharadwajareddy07'
  },
  {
    id: 'developer-portfolio',
    title: 'Developer Portfolio Website',
    subtitle: 'Personal Portfolio & Case Study Showcase',
    category: 'Portfolio',
    badge: 'React 19 + TS',
    accentColor: '#2F6BFF',
    description:
      'Developed a responsive, developer-focused portfolio to showcase technical skills, projects, education, and experience with GitHub integration and recruiter-focused resume sections.',
    problem:
      'Needed a modern, scannable hub presenting technical depth, live projects, RAG architecture, and resume details cleanly for recruiters and engineering teams.',
    solution:
      'Built a responsive React 19, TypeScript, Vite, and Tailwind CSS portfolio featuring interactive navigation, project case studies, GitHub integration, and printable resume views.',
    architecture:
      'React 19 + TypeScript (Vite) → Tailwind CSS Design System → Framer Motion Interactions → GitHub API Integration.',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS'],
    keyFeatures: [
      'Responsive, developer-focused layout',
      'Showcases technical skills, projects, education & experience',
      'Interactive navigation and project case study modals',
      'GitHub integration and recruiter-focused resume & contact sections'
    ],
    metrics: [
      { label: 'Framework', value: 'React 19' },
      { label: 'Language', value: 'TypeScript' },
      { label: 'Build', value: 'Vite' }
    ],
    githubUrl: 'https://github.com/bharadwajareddy07/My-Portfolio',
    liveDemoUrl: 'https://my-portfolio-nine-phi-38.vercel.app/'
  }
];
