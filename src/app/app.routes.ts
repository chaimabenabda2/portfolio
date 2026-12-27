import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { About } from './features/about/about';
import { Projects } from './features/projects/projects';
import { Experience } from './features/experience/experience';
import { Skills } from './features/skills/skills';
import { ProjectDetails } from './features/project-details/project-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'projects', component: Projects },
  { path: 'projects/:id', component: ProjectDetails },
  { path: 'experience', component: Experience },
  { path: 'skills', component: Skills },
  { path: '**', redirectTo: '' }
];