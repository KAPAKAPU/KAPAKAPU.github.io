export type ResearchClassification = 'Academic project' | 'Published research';

export interface ResearchItem {
  id: string;
  classification: ResearchClassification;
  title: string;
  context: string;
  summary: string;
  methodology: string[];
  stack: string[];
  statusNote: string;
  datasetNote?: string;
  metricsNote?: string;
  paperUrl?: string;
  repoUrl?: string;
}

export const researchItems: ResearchItem[] = [
  {
    id: 'plant-disease-detection',
    classification: 'Academic project',
    title: 'Plant Disease Detection using Deep Learning',
    context: 'Final-Year B.Tech Engineering Project · Computer Engineering',
    summary:
      'An image-based plant disease detection project developed as a final-year engineering project, exploring convolutional neural network architectures including ResNet and EfficientNet for automated plant disease identification.',
    methodology: [
      'Formulated plant disease identification as an image classification workflow.',
      'Worked with deep-learning image classification architectures including ResNet and EfficientNet.',
    ],
    stack: ['Python', 'Deep Learning', 'ResNet', 'EfficientNet'],
    statusNote:
      'This is an academic final-year project and is not listed here as a formally published or peer-reviewed research paper.',
    datasetNote: '',
    metricsNote: '',
    paperUrl: '',
    repoUrl: '',
  },
];
