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
  {
    id: 'iit-madras',
    title: '',
    issuer: 'IIT Madras',
    featured: true,
    verified: false,
    date: '',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'anthropic',
    title: '',
    issuer: 'Anthropic',
    featured: true,
    verified: false,
    date: '',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'ibm',
    title: '',
    issuer: 'IBM',
    featured: true,
    verified: false,
    date: '',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'google-cloud',
    title: '',
    issuer: 'Google Cloud',
    featured: true,
    verified: false,
    date: '',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'microsoft',
    title: '',
    issuer: 'Microsoft',
    featured: true,
    verified: false,
    date: '',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'deloitte-simulation',
    title: '',
    issuer: 'Deloitte',
    category: 'job-simulation',
    featured: false,
    verified: false,
    date: '',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
  {
    id: 'lloyds-simulation',
    title: '',
    issuer: 'Lloyds Banking Group',
    category: 'job-simulation',
    featured: false,
    verified: false,
    date: '',
    credentialId: '',
    verificationUrl: '',
    imageUrl: '',
    summary: '',
  },
];
