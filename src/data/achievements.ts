export type AchievementIconKey = 'sparkles' | 'trophy' | 'cpu' | 'book';

export interface Achievement {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: AchievementIconKey;
  highlight?: string;
}

export const achievements: Achievement[] = [
  {
    id: 'iit-bombay-techfest',
    category: 'Workshop',
    title: 'IIT Bombay Techfest · Robotics & Drone Building',
    description:
      'Participated in a robotics and drone-building workshop at IIT Bombay Techfest, gaining hands-on exposure to robotics and drone construction.',
    icon: 'cpu',
  },
  {
    id: 'techfest-recognition',
    category: 'Recognition',
    title: 'Fastest Participant & Youngest Attendee',
    description:
      'Recognised at the IIT Bombay Techfest robotics and drone-building workshop as the fastest participant and youngest attendee.',
    icon: 'trophy',
    highlight: 'Event recognition',
  },
  {
    id: 'self-directed-robotics',
    category: 'Self-learning',
    title: 'LEGO Mindstorms & Block-Based Programming',
    description:
      'Independently learned LEGO Mindstorms and block-based programming to understand robotics fundamentals and prepare practical teaching exercises.',
    icon: 'sparkles',
  },
  {
    id: 'teaching-tutoring',
    category: 'Teaching',
    title: 'Robotics Instructor & Academic Tutor',
    description:
      'Conducted hands-on robotics workshops for children, translating technical concepts into approachable learning. Also taught Mathematics, Physics and Chemistry to school students, building problem-solving and logical-thinking skills.',
    icon: 'book',
  },
];
