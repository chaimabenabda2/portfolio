export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  contributions: string[];
  methodology: string[];
  challenges: string[];
  results: string[];
  technologies: string[];
  images: string[];
  githubUrl?: string;
}