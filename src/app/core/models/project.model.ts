import type { Publication } from './publication.model';
export const categories = [
  'Computer Vision',
  'Machine Learning',
  'Industrial AI',
  'Software Engineering',
  'MLOps',
  'Academic Research',
] as const;
export const types = ['Professional', 'Academic', 'Personal'] as const;
export interface ProjectImage {
  src: string;
  alt: string;
}
export interface Metric {
  label: string;
  value: string;
}
export interface ArchitectureStep {
  label: string;
}
export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: (typeof categories)[number][];
  projectType: (typeof types)[number];
  period: string;
  shortDescription: string;
  overview: string;
  problem: string;
  objectives: string;
  responsibilities: string;
  methodology: string;
  architecture: ArchitectureStep[];
  challenges: string;
  results: string;
  lessonsLearned: string;
  technologies: string[];
  thumbnail: ProjectImage;
  images: ProjectImage[];
  metrics: Metric[];
  githubUrl?: string;
  publicationUrl?: string;
  confidentialityStatus: 'Public research' | 'Public summary only';
  publications?: Publication[];
}
