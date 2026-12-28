import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { profile } from './data/profile';
export const routes: Routes = [
  { path: '', component: Home, title: profile.headline },
  {
    path: 'about',
    title: 'About',
    data: { description: 'Engineering background, technical interests and areas of expertise.' },
    loadComponent: () => import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'projects',
    title: 'Projects',
    data: {
      description: 'Browse computer vision, industrial software and machine learning projects.',
    },
    loadComponent: () => import('./features/projects/projects').then((m) => m.Projects),
  },
  {
    path: 'projects/:id',
    title: 'ProjectDetails',
    data: { description: 'Explore the engineering project gallery.' },
    loadComponent: () =>
      import('./features/project-details/project-details').then((m) => m.ProjectDetails),
  },
  {
    path: 'experience',
    title: 'Experience',
    data: { description: 'Industrial AI work and research internships at HTWK Leipzig.' },
    loadComponent: () => import('./features/experience/experience').then((m) => m.Experience),
  },
  {
    path: 'skills',
    title: 'Skills',
    data: { description: 'Programming, machine learning, vision and infrastructure tools.' },
    loadComponent: () => import('./features/skills/skills').then((m) => m.Skills),
  },
  {
    path: 'research',
    title: 'Research',
    data: { description: 'IEEE SSD 2025 publications on indoor localization.' },
    loadComponent: () => import('./features/research/research').then((m) => m.Research),
  },
  {
    path: 'education',
    title: 'Education',
    data: { description: 'Engineering degrees, certifications and languages.' },
    loadComponent: () => import('./features/education/education').then((m) => m.Education),
  },
  {
    path: '**',
    title: 'Page not found',
    data: { description: 'This portfolio address could not be found.' },
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
