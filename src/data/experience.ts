import { ExperienceItem } from '@/types/portfolio';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'innovgeist-genai-intern',
    role: 'GenAI Intern',
    company: 'Innovgeist',
    duration: 'April 2026 – June 2026',
    summary:
      'Engineered scalable backend APIs and a low-latency Retrieval-Augmented Generation (RAG) architecture powering AI chat, document ingestion, and quiz generation for a learning platform serving 400+ registered students.',
    techStack: ['Python', 'FastAPI', 'LangChain', 'HuggingFace', 'ChromaDB', 'Groq', 'JWT'],
    contributions: [
      {
        title: 'Scalable FastAPI Platform Endpoints',
        detail:
          'Designed and shipped FastAPI endpoints for multi-course document ingestion, RAG-based conversational chat, and automated AI quiz generation on a Generative AI learning platform serving 400+ registered students.',
        metric: '400+ students',
      },
      {
        title: 'JWT-Authenticated Authorization',
        detail:
          'Implemented stateless JWT-authenticated authorization middlewares to protect student and platform API routes and enforce secure application access.',
        metric: 'JWT Security',
      },
      {
        title: 'Low-Latency RAG Pipeline (LangChain + ChromaDB + Groq)',
        detail:
          'Architected a fault-tolerant semantic retrieval pipeline combining LangChain, ChromaDB vector indexing, HuggingFace embeddings, and Llama 3.1 inference via Groq.',
        metric: 'Llama 3.1 + Groq',
      },
      {
        title: 'Multi-Course PDF Semantic Retrieval',
        detail:
          'Enabled accurate cross-document semantic retrieval across multiple uploaded course PDFs to ground both interactive Q&A chat and contextual question generation.',
        metric: 'Multi-PDF RAG',
      },
    ],
    architectureSteps: [
      {
        stage: '01',
        label: 'Course PDFs & JWT Auth',
        detail: 'Authenticated FastAPI ingestion endpoints chunk and validate multi-course PDF uploads.',
      },
      {
        stage: '02',
        label: 'HuggingFace + ChromaDB',
        detail: 'Documents are embedded with HuggingFace models and indexed inside ChromaDB collections.',
      },
      {
        stage: '03',
        label: 'LangChain Retrieval',
        detail: 'Relevant semantic context chunks are retrieved per course query with fault-tolerant routing.',
      },
      {
        stage: '04',
        label: 'Llama 3.1 via Groq',
        detail: 'Low-latency inference powers grounded student chat and automated quiz generation.',
      },
    ],
  },
];
