import type { SkillCategory } from '../core/skills.model';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Computer Vision',
    skills: ['OpenCV', 'YOLO', 'SAM 2.1', 'Detection Transformers', 'SAHI', 'Image Segmentation'],
  },

  {
    title: 'Machine Learning & Data Science',
    skills: [
      'TensorFlow',
      'Deep Learning',
      'Machine Learning',
      'Optuna',
      'Time Series Analysis',
      'Vision-Language Models',
    ],
  },

  {
    title: 'Programming Languages',
    skills: ['Python', 'SQL', 'TypeScript'],
  },

  {
    title: 'Industrial Systems',
    skills: ['ROS 2', 'PySerial', 'WebSockets', 'Sensor Integration'],
  },

  {
    title: 'MLOps & Infrastructure',
    skills: ['Docker', 'MLflow', 'FastAPI', 'Azure AI', 'GPU Servers', 'Git'],
  },

  {
    title: 'Visualization & Annotation',
    skills: ['Angular', 'Three.js', 'Label Studio', 'CVAT'],
  },
];
