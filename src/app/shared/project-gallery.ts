import { Component, input } from '@angular/core';
import type { Project } from '../core/models/project.model';
import { ProjectCard } from './project-card/project-card';
@Component({
  selector: 'app-project-gallery',
  imports: [ProjectCard],
  template: `<div class="grid">
    @for (p of projects(); track p.id) {
      <app-project-card [project]="p" />
    }
  </div>`,
})
export class ProjectGallery {
  projects = input.required<Project[]>();
}
