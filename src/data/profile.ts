export interface NavItem {
  label: string;
  id: string;
}

export interface SocialLink {
  label: string;
  href: string;
  platform: 'github' | 'linkedin';
}

export interface WhatsAppContact {
  /** Supplied phone number digits preserved verbatim. Note: wa.me links expect full international E.164 digits (country code + subscriber number, without '+'). */
  number: string;
  label: string;
}

export interface QuickFact {
  value: string;
  label: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export const profile = {
  name: 'Kashyaup Kumar',
  initials: 'KK',
  role: 'Software Developer · AI Enthusiast',
  location: 'Mumbai, India',
  city: 'Mumbai',
  country: 'India',
  email: 'kashhyyapkumar@gmail.com',
  whatsapp: {
    number: '9167026661',
    label: 'WhatsApp me',
  } satisfies WhatsAppContact,
  eyebrow: 'OPEN TO MEANINGFUL AI & SOFTWARE OPPORTUNITIES',
  coreTags: ['BUILD', 'LEARN', 'ITERATE'] as const,
};

export function getWhatsAppUrl(phoneNumber: string): string {
  const digitsOnly = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}`;
}

export function isValidExternalUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const navItems: NavItem[] = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Research', id: 'research' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Education', id: 'education' },
  { label: 'Achievements', id: 'achievements' },
  { label: 'Contact', id: 'contact' },
];

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/KAPAKAPU',
    platform: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kashyaup-kumar',
    platform: 'linkedin',
  },
];

export const tickerItems: string[] = [
  'PYTHON',
  'REACT',
  'ANGULAR',
  'FASTAPI',
  'GENERATIVE AI',
  'RAG',
  'AZURE OPENAI',
  'TYPESCRIPT',
];

export const quickFacts: QuickFact[] = [
  { value: '8.52/10', label: 'B.Tech CGPA' },
  { value: '2024', label: 'Graduation year' },
  { value: profile.city, label: profile.country },
];

export const educationEntries: EducationEntry[] = [
  {
    degree: 'B.Tech · Computer Engineering',
    institution: 'Ramrao Adik Institute of Technology, Navi Mumbai',
    period: '2020 — 2024',
    score: 'CGPA 8.52/10',
  },
];
