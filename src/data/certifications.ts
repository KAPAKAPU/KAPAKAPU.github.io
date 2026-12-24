export type CertificationCategory =
  | 'professional-certification'
  | 'course-completion'
  | 'job-simulation';

export interface Certification {
  id: string;
  /** Exact credential title once confirmed (do not invent). */
  title: string;
  issuer: string;
  /** Distinguish professional certifications, course-completion certificates, and job simulations. Leave unset until confirmed. */
  category?: CertificationCategory;
  featured: boolean;
  /** Only set to true when the credential has been confirmed with a valid verificationUrl. */
  verified: boolean;
  date?: string;
  credentialId?: string;
  verificationUrl?: string;
  imageUrl?: string;
  summary?: string;
}

export const certificationCategoryLabels: Record<CertificationCategory, string> = {
  'professional-certification': 'Professional certification',
  'course-completion': 'Course completion',
  'job-simulation': 'Job simulation',
};

export const certifications: Certification[] = [
  // Anthropic
  {
    id: 'anthropic-claude-code-in-action',
    title: 'Claude Academy: Claude Code in Action',
    issuer: 'Anthropic',
    category: 'course-completion',
    featured: true,
    verified: false,
    date: 'December 2026',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'anthropic-introduction-to-subagents',
    title: 'Certificate of Completion: Introduction to Subagents',
    issuer: 'Anthropic',
    category: 'course-completion',
    featured: true,
    verified: false,
    date: 'March 2026',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'anthropic-mcp-advanced-topics',
    title: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic',
    category: 'course-completion',
    featured: true,
    verified: false,
    date: 'March 2026',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'anthropic-introduction-to-agent-skills',
    title: 'Certificate of Completion: Introduction to Agent Skills',
    issuer: 'Anthropic',
    category: 'course-completion',
    featured: true,
    verified: false,
    date: 'March 2026',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'anthropic-introduction-to-mcp',
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    category: 'course-completion',
    featured: true,
    verified: false,
    date: 'March 2026',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },

  // IBM
  {
    id: 'ibm-python-data-science-ai-development',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM',
    category: 'course-completion',
    featured: true,
    verified: false,
    date: 'September 2025',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'ibm-genai-prompt-engineering-basics',
    title: 'Generative AI: Prompt Engineering Basics',
    issuer: 'IBM',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'August 2025',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'ibm-genai-introduction-and-applications',
    title: 'Generative AI: Introduction and Applications',
    issuer: 'IBM',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'August 2025',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'ibm-introduction-to-ai',
    title: 'Introduction to Artificial Intelligence (AI)',
    issuer: 'IBM',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'August 2025',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },

  // Google / Google Cloud (kept separate until confirmed whether duplicate on LinkedIn)
  {
    id: 'google-cloud-introduction-to-llms',
    title: 'Introduction to Large Language Models',
    issuer: 'Google Cloud',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: '',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'google-introduction-to-llms',
    title: 'Introduction to Large Language Models',
    issuer: 'Google',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: '',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },

  // Microsoft
  {
    id: 'microsoft-azure-computer-vision-app',
    title: 'Build a Computer Vision App with Azure Cognitive Services',
    issuer: 'Microsoft',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'July 2025',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'microsoft-career-essentials-generative-ai',
    title: 'Career Essentials in Generative AI',
    issuer: 'Microsoft',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'February 2024',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },

  // Professional Job Simulations
  {
    id: 'lloyds-forage-data-science-simulation',
    title: 'Data Science Job Simulation',
    issuer: 'Lloyds Banking Group / Forage',
    category: 'job-simulation',
    featured: false,
    verified: false,
    date: 'July 2025',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'deloitte-forage-data-analytics-simulation',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia / Forage',
    category: 'job-simulation',
    featured: false,
    verified: false,
    date: 'June 2025',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },

  // LinkedIn Learning
  {
    id: 'linkedin-learning-introduction-to-ai',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'LinkedIn Learning',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'February 2024',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'linkedin-learning-ethics-generative-ai',
    title: 'Ethics in the Age of Generative AI',
    issuer: 'LinkedIn Learning',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'February 2024',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'linkedin-learning-streamlining-work-with-copilot',
    title: 'Streamlining Your Work with Copilot (formerly Bing Chat / Bing Chat Enterprise)',
    issuer: 'LinkedIn Learning',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'February 2024',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'linkedin-learning-microsoft-365-copilot',
    title: 'Learning Microsoft 365 Copilot',
    issuer: 'LinkedIn Learning',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'February 2024',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'linkedin-learning-genai-online-search',
    title: 'Generative AI: The Evolution of Thoughtful Online Search',
    issuer: 'LinkedIn Learning',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'February 2024',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'linkedin-learning-what-is-generative-ai',
    title: 'What Is Generative AI?',
    issuer: 'LinkedIn Learning',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'February 2024',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },

  // Other Courses and Credentials
  {
    id: 'udemy-complete-dsa-python',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'October 2023',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'coursera-seo-squarespace',
    title: 'Search Engine Optimization (SEO) with Squarespace',
    issuer: 'Coursera',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'August 2023',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'udemy-sql-mysql-data-analytics-bi',
    title: 'SQL – MySQL for Data Analytics and Business Intelligence',
    issuer: 'Udemy',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'June 2023',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'coursera-semantic-segmentation-sagemaker',
    title: 'Semantic Segmentation with Amazon SageMaker',
    issuer: 'Coursera',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'June 2023',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'coursera-facial-expression-recognition-pytorch',
    title: 'Facial Expression Recognition with PyTorch',
    issuer: 'Coursera',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'June 2023',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'coursera-business-analysis-spreadsheets-basics',
    title: 'Introduction to Business Analysis Using Spreadsheets: Basics',
    issuer: 'Coursera',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'June 2023',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'iit-madras-advanced-cert-data-science-ai',
    title: 'Advanced Certification in Data Science and AI',
    issuer: 'Indian Institute of Technology, Madras',
    category: 'professional-certification',
    featured: false,
    verified: false,
    date: 'October 2021',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'hbs-online-entrepreneurship-essentials',
    title: 'Entrepreneurship Essentials',
    issuer: 'Harvard Business School Online',
    category: 'course-completion',
    featured: false,
    verified: false,
    date: 'June 2021',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
];

function parseCertificationDate(dateValue?: string): number | null {
  const value = dateValue?.trim();
  if (!value) return null;

  const isoMatch = value.match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = isoMatch[2] ? Number(isoMatch[2]) : 1;
    const day = isoMatch[3] ? Number(isoMatch[3]) : 1;
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      const candidate = new Date(Date.UTC(year, month - 1, day));
      if (
        candidate.getUTCFullYear() === year &&
        candidate.getUTCMonth() === month - 1 &&
        candidate.getUTCDate() === day
      ) {
        return candidate.getTime();
      }
    }
    return null;
  }

  const normalized = value.replace(/\bsept\b\.?/i, 'Sep');
  const parsed = Date.parse(normalized);
  return Number.isNaN(parsed) ? null : parsed;
}

/**
 * Returns a new array sorted by issue date (newest first), keeping entries
 * without a confirmed parseable date after dated entries in their original order.
 */
export function sortCertificationsByDate(items: Certification[]): Certification[] {
  return items
    .map((certification, index) => ({
      certification,
      index,
      timestamp: parseCertificationDate(certification.date),
    }))
    .sort((a, b) => {
      if (a.timestamp !== null && b.timestamp !== null) {
        return b.timestamp - a.timestamp || a.index - b.index;
      }
      if (a.timestamp !== null) return -1;
      if (b.timestamp !== null) return 1;
      return a.index - b.index;
    })
    .map(({ certification }) => certification);
}
