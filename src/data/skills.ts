import { SkillCategory } from '@/types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    description: 'Core languages used across competitive programming, backend services, and modern web interfaces.',
    skills: [
      { name: 'C', iconKey: 'terminal', context: 'Systems & low-level fundamentals' },
      { name: 'C++', iconKey: 'cpu', context: 'Competitive programming & DSA' },
      { name: 'Python', iconKey: 'code', context: 'FastAPI, LangChain & GenAI pipelines' },
      { name: 'JavaScript', iconKey: 'braces', context: 'Full-stack web & REST APIs' },
      { name: 'HTML', iconKey: 'layout', context: 'Semantic web structure' },
      { name: 'CSS', iconKey: 'palette', context: 'Responsive layouts & design systems' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Libraries',
    description: 'Application frameworks powering interactive client portals, REST backends, and LLM orchestration.',
    skills: [
      { name: 'React.js', iconKey: 'atom', context: 'Interactive frontend interfaces' },
      { name: 'Node.js', iconKey: 'server', context: 'Event-driven backend runtime' },
      { name: 'Express.js', iconKey: 'route', context: 'REST APIs & security middlewares' },
      { name: 'FastAPI', iconKey: 'zap', context: 'High-throughput Python AI endpoints' },
      { name: 'LangChain', iconKey: 'link', context: 'RAG chains & query routing' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'Relational, document, and vector stores supporting transactional and semantic retrieval workloads.',
    skills: [
      { name: 'MongoDB', iconKey: 'database', context: 'Document store for civic workflows' },
      { name: 'MySQL', iconKey: 'table', context: 'Relational schema design & SQL' },
      { name: 'PostgreSQL', iconKey: 'hardDrive', context: 'Structured relational persistence' },
      { name: 'SQLite', iconKey: 'fileSpreadsheet', context: 'Lightweight structured query engine' },
      { name: 'ChromaDB', iconKey: 'sparkles', context: 'Vector embeddings & semantic search' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    description: 'Developer tooling, inference providers, and deployment platforms for shipping reliable software.',
    skills: [
      { name: 'Git', iconKey: 'gitBranch', context: 'Version control & branching' },
      { name: 'GitHub', iconKey: 'github', context: 'Code collaboration & repositories' },
      { name: 'Postman', iconKey: 'send', context: 'API testing & request validation' },
      { name: 'Vercel', iconKey: 'triangle', context: 'Frontend & full-stack deployment' },
      { name: 'Groq', iconKey: 'flame', context: 'Low-latency Llama 3.1 inference' },
      { name: 'HuggingFace', iconKey: 'brain', context: 'Embeddings & open-source models' },
    ],
  },
  {
    id: 'core',
    label: 'Core Subjects',
    description: 'Computer science fundamentals guiding system design, debugging, and algorithmic efficiency.',
    skills: [
      { name: 'Data Structures and Algorithms', iconKey: 'binary', context: '1,050+ problems across LC & CF' },
      { name: 'Object-Oriented Programming', iconKey: 'blocks', context: 'Modular & maintainable abstractions' },
      { name: 'Database Management Systems', iconKey: 'layers', context: 'Indexing, normalization & querying' },
      { name: 'Operating Systems', iconKey: 'cpu', context: 'Concurrency, memory & processes' },
      { name: 'Computer Networks', iconKey: 'network', context: 'HTTP, auth flows & rate limiting' },
    ],
  },
];
