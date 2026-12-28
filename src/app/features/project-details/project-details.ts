import { Component } from '@angular/core';
import { computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { projects } from '../../data/projects';
import { ArchitectureDiagram } from '../../shared/architecture-diagram';
import { ResultsSection } from '../../shared/results-section';
import { ProjectGallery } from '../../shared/project-gallery';
import { PublicationCard } from '../../shared/publication-card';
import { TechnologyTag } from '../../shared/technology-tag';
@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.html',
  styleUrl: './project-details.scss',
  imports: [
    RouterLink,
    ArchitectureDiagram,
    ResultsSection,
    ProjectGallery,
    PublicationCard,
    TechnologyTag,
  ],
})
export class ProjectDetails {
  params = toSignal(inject(ActivatedRoute).paramMap);
  project = computed(() => projects.find((p) => p.id === this.params()?.get('id')));
  next = computed(() => projects[(projects.indexOf(this.project()!) + 1) % projects.length]);
  related = computed(() => {
    const current = this.project();
    return projects
      .filter((p) => p !== current && p.category.some((c) => current?.category.includes(c)))
      .slice(0, 3);
  });
}
