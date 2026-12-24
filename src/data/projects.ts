export type ProjectIconKey = 'brain' | 'sparkles' | 'code' | 'layers' | 'graduation';

export type ProjectStatus =
  | 'Featured'
  | 'In development'
  | 'Repository available'
  | 'Academic project';

export interface ProjectCaseStudy {
  problemStatement?: string;
  technicalApproach?: string;
  implementationDetails?: string;
  results?: string;
}

export interface Project {
  id: string;
  title: string;
  type: string;
  status: ProjectStatus;
  icon: ProjectIconKey;
  description: string;
  stack: string[];
  detail: string;
  caseStudy: ProjectCaseStudy;
  link?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    id: 'research-agent',
    title: 'Full-Stack Research Agent',
    type: 'Agentic AI · Full Stack',
    status: 'Featured',
    icon: 'brain',
    description:
      'An AI-powered application designed to generate structured research reports through an agentic workflow.',
    stack: ['Python', 'FastAPI', 'React', 'Azure OpenAI'],
    detail:
      'Built around agentic AI concepts, API orchestration and a modern React interface.',
    caseStudy: {
      problemStatement:
        'Manual research synthesis often requires gathering, structuring, and formatting information across multiple steps before producing a readable report.',
      technicalApproach:
        'Designed around an agentic AI workflow with API orchestration via FastAPI, Azure OpenAI integration, and a React frontend for interacting with generated reports.',
      implementationDetails:
        'Built around agentic AI concepts, API orchestration and a modern React interface.',
    },
    link: '',
    repo: '',
  },
  {
    id: 'ai-job-agent',
    title: 'AI Job Agent',
    type: 'Generative AI',
    status: 'In development',
    icon: 'sparkles',
    description:
      'An AI-assisted job workflow project using Azure OpenAI to support job-related tasks.',
    stack: ['Python', 'Azure OpenAI', 'LLMs'],
    detail: '',
    caseStudy: {
      problemStatement:
        'Job-search workflows involve repetitive drafting and analysis tasks that can benefit from structured AI assistance.',
      technicalApproach:
        'Explores LLM-powered assistance using Python and Azure OpenAI to support job-related workflow tasks.',
    },
    link: '',
    repo: '',
  },
  {
    id: 'qna-bot',
    title: 'Q&A Bot',
    type: 'Retrieval-Augmented Generation',
    status: 'Repository available',
    icon: 'code',
    description:
      'A question-answering application exploring document retrieval, semantic representations and vector search.',
    stack: ['Python', 'Word2Vec', 'Pinecone', 'NLP'],
    detail:
      'A practical exploration of retrieval-based question answering and vector database workflows.',
    caseStudy: {
      problemStatement:
        'Locating relevant answers within documents requires moving beyond exact keyword matching toward semantic retrieval.',
      technicalApproach:
        'Explores retrieval-based question answering using semantic representations with Word2Vec and vector search backed by Pinecone.',
      implementationDetails:
        'Implemented in Python as a practical exploration of document retrieval, embeddings, and vector database workflows.',
    },
    link: '',
    repo: 'https://github.com/KAPAKAPU/QandA_Bot',
  },
  {
    id: 'bitebid',
    title: 'BiteBid',
    type: 'Product · Full Stack',
    status: 'In development',
    icon: 'layers',
    description:
      'A city-based food bidding and leaderboard concept designed to help local cafés compete for visibility.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    detail:
      'The product concept includes city-level leaderboards and daily bidding mechanics.',
    caseStudy: {
      problemStatement:
        'Local cafés often struggle to stand out in crowded city food-discovery listings without transparent visibility mechanics.',
      technicalApproach:
        'Product concept built around city-level leaderboards and daily bidding mechanics using a React + TypeScript frontend and FastAPI + PostgreSQL backend.',
    },
    link: '',
    repo: '',
  },
  {
    id: 'plant-disease-detection',
    title: 'Plant Disease Detection',
    type: 'Deep Learning',
    status: 'Academic project',
    icon: 'graduation',
    description:
      'An image-based plant disease detection project developed as a final-year engineering project.',
    stack: ['Python', 'Deep Learning', 'ResNet', 'EfficientNet'],
    detail:
      'Worked with deep-learning image classification approaches for plant disease identification.',
    caseStudy: {
      problemStatement:
        'Identifying plant diseases visually from leaf imagery can be slow and error-prone without automated classification support.',
      technicalApproach:
        'Applied deep-learning image classification approaches using convolutional architectures including ResNet and EfficientNet.',
      implementationDetails:
        'Developed as a final-year Computer Engineering project in Python.',
    },
    link: '',
    repo: '',
  },
];
