import { Component } from '@angular/core';
import { signal, computed } from '@angular/core';
import { projects, additional } from '../../data/projects';
import { ProjectGallery } from '../../shared/project-gallery';
import { ProjectFilter } from '../../shared/project-filter';
@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  imports: [ProjectGallery, ProjectFilter],
})
export class Projects {
  total = projects.length;
  query = signal('');
  category = signal('');
  type = signal('');
  matching = computed(() =>
    projects.filter(
      (p) =>
        (!this.category() || p.category.some((c) => c === this.category())) &&
        (!this.type() || p.projectType === this.type()) &&
        [p.title, p.subtitle, p.shortDescription, p.overview, ...p.technologies]
          .join(' ')
          .toLowerCase()
          .includes(this.query().trim().toLowerCase()),
    ),
  );
  main = computed(() => this.matching().filter((p) => !additional.includes(p)));
  extra = computed(() => this.matching().filter((p) => additional.includes(p)));
}
