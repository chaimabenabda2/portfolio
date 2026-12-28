import { Experience } from '../core/models/experience.model';

export const EXPERIENCES: Experience[] = [
  {
    company: 'Grünspecht Vision Labs GmbH',
    position: 'Data Science Engineer',
    period: 'January 2025 – Present',
    location: 'Germany',

    description:
      'Development of AI-driven industrial inspection, monitoring and analytics systems.',

    responsibilities: [
      'Multi-sensor automated quality inspection',
      'Computer vision and 3D surface reconstruction',
      'Industrial defect detection using deep learning',
      'Production monitoring and video analysis',
      'Real-time 3D machinery visualization',
      'Agricultural AI and weed detection',
      'MLOps architecture and data cleaning workflows',
      'Technical documentation, testing and intern supervision',
    ],

    technologies: [
      'Python',
      'TensorFlow',
      'ROS 2',
      'Docker',
      'OpenCV',
      'YOLO',
      'Optuna',
      'Angular',
      'Three.js',
      'VLMs',
    ],
  },

  {
    company: 'HTWK Leipzig',
    position: 'Data Scientist Intern',
    period: 'June – September 2023 / February – May 2024',
    location: 'Germany',

    description:
      'Research internships supported by a DAAD scholarship, focusing on machine learning and indoor localization.',

    responsibilities: [
      'Real-time sensor data acquisition',
      'Time-series data analysis',
      'Machine learning for indoor localization',
      'Neural network development and experimentation',
    ],

    technologies: ['Python', 'Machine Learning', 'Neural Networks', 'Time Series Analysis'],
  },
];
