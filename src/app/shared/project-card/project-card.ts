import { Component } from '@angular/core';
import { input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Project } from '../../core/models/project.model';
import { TechnologyTag } from '../technology-tag';
@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  imports: [RouterLink, TechnologyTag],
})
export class ProjectCard {
  project = input.required<Project>();
}
