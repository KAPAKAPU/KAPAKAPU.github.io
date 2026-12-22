export interface SkillGroup {
  group: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'C++', 'Java', 'SQL', 'C#'],
  },
  {
    group: 'Frontend & Backend',
    items: ['React', 'Angular', '.NET Core', 'FastAPI', 'REST APIs', 'HTML & CSS'],
  },
  {
    group: 'AI & Data',
    items: [
      'Generative AI',
      'RAG',
      'LLMs',
      'PyTorch',
      'TensorFlow',
      'scikit-learn',
      'Pinecone',
    ],
  },
  {
    group: 'Tools & Platforms',
    items: [
      'Git & GitHub',
      'SQL Server',
      'PostgreSQL',
      'MongoDB',
      'Azure OpenAI',
      'Metabase',
      'Tableau',
    ],
  },
];
