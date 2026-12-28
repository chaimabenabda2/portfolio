interface Profile {
  name: string;
  headline: string;
  summary: string[];
  githubUrl?: string;
  linkedinUrl?: string;
  cvUrl?: string;
}
export const profile: Profile = {
  name: 'Chaima Ben Abdallah',
  headline: 'Data Science & AI Engineer | Computer Vision & Industrial Systems',
  summary: [
    'I combine machine learning, computer vision, data analysis and software development to solve industrial inspection problems.',
    'I build inspection and analytics systems that connect cameras and sensors to ROS 2 backends and machine learning models.',
    'My research at HTWK Leipzig explored how machine learning and time-series analysis can estimate indoor positions from real-time sensor data. This work contributed to two IEEE conference publications.',
  ],
};
export const interests = [
  'Computer Vision',
  'Artificial Intelligence',
  'Deep Learning',
  'Industrial AI',
  'MLOps',
  'Sensor Integration',
  'Intelligent Systems',
  'Data Science',
];
export interface Expertise {
  title: string;
  description: string;
}
export const expertise: Expertise[] = [
  {
    title: 'Computer Vision',
    description:
      'Automated visual inspection, image processing, object detection and segmentation.',
  },
  {
    title: 'Data Science & Machine Learning',
    description: 'Deep learning, time-series analysis, model optimization and evaluation.',
  },
  {
    title: 'Industrial AI',
    description: 'AI-driven inspection devices, multi-sensor systems and production monitoring.',
  },
  {
    title: 'MLOps & System Integration',
    description: 'AI workflow architecture, GPU-based experimentation and software integration.',
  },
];
