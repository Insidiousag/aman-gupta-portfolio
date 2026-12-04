import { ProjectItem } from '@/types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'suvidha',
    title: 'Suvidha — Smart City Civic Service Kiosk',
    tagline: 'Unified multilingual civic-service terminal built for shared public kiosks',
    category: 'Full-Stack Development / Smart City Technology',
    badge: 'National Top 10 Finalist • CDAC SUVIDHA 2026',
    description:
      'A Smart City Civic Service Kiosk designed to simplify citizen access to municipal and utility services through a unified, secure, and accessible digital interface.',
    problemSolved:
      'Public civic workflows are often fragmented across separate department portals and unfriendly to shared-kiosk environments. Suvidha unifies Electricity, Gas, and Municipality workflows behind a stateless, privacy-hardened interface with multilingual guidance.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Twilio', 'Nodemailer'],
    contributions: [
      'Architected a civic-service kiosk with role-based REST APIs supporting 10+ citizen workflows across 3 government departments.',
      'Built a multilingual citizen-assistance chatbot with intent-based query routing for automated service guidance.',
      'Designed a stateless public-terminal session model with a 5-minute auto-reset and tamper-resistant request tracking to protect shared-device privacy.',
      'Implemented dual-channel OTP authentication using Twilio SMS and Nodemailer.',
      'Hardened login and OTP verification flows with IP-based request throttling (5 req / 15 min) to mitigate brute-force and OTP abuse.',
    ],
    features: [
      '10-language kiosk selector & accessible UI',
      '10+ workflows across 3 departments',
      '5-min stateless auto-reset session',
      'IP throttling (5 req/15 min) + OTP auth',
    ],
    githubUrl: 'https://github.com/aayushkanungo02/smartcitycivicservice',
    liveUrl: 'https://suvidha-pearl.vercel.app/',
    previewType: 'screenshot',
    screenshotSrc: '/projects/suvidha-preview.png',
    screenshotAlt: 'Actual live screenshot of the Suvidha Smart City Civic Service Kiosk landing screen',
    accent: 'blue',
  },
  {
    id: 'placemate-ai',
    title: 'PlaceMate AI',
    tagline: 'Hybrid SQL + RAG placement assistant with intelligent intent routing',
    category: 'Artificial Intelligence / RAG / Placement Assistant',
    badge: 'Hybrid SQL + RAG Architecture',
    description:
      'An AI-powered placement assistant combining structured SQL queries with semantic vector retrieval to help students discover relevant placement insights and preparation records.',
    problemSolved:
      'Pure vector-RAG systems struggle with exact aggregations and filter-based queries over tabular placement records, while SQL-only tools cannot answer unstructured interview preparation questions. PlaceMate AI routes each query to the optimal pipeline.',
    techStack: ['Python', 'Streamlit', 'LangChain', 'ChromaDB', 'SQLite', 'Groq', 'HuggingFace'],
    contributions: [
      'Built a hybrid placement assistant combining ChromaDB vector search with SQLite structured queries across 100+ placement records.',
      'Engineered an intent-based query router to dynamically dispatch between SQL and RAG pipelines, eliminating redundant LLM calls and lowering latency for structured lookups.',
      'Built an automated document ingestion pipeline indexing placement documents via HuggingFace embeddings into ChromaDB.',
      'Implemented role-based access control separating admin (upload & manage) and student (Q&A) workflows.',
    ],
    features: [
      'Dynamic SQL vs. RAG intent router',
      '100+ structured placement records',
      'Zero redundant LLM calls on SQL hits',
      'Admin & Student RBAC workflows',
    ],
    githubUrl: 'https://github.com/Insidiousag/PlaceMate-AI',
    previewType: 'architecture',
    accent: 'violet',
  },
];
