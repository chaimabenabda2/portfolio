import { Component, input } from '@angular/core';
import type { Project, Metric, ProjectImage } from '../core/models/project.model';
@Component({
  selector: 'app-metric-card',
  template: '<div class="panel"><strong>{{metric().value}}</strong> {{metric().label}}</div>',
})
export class MetricCard {
  metric = input.required<Metric>();
}
@Component({
  selector: 'app-image-gallery',
  template: `<div class="grid">
    @for (image of images(); track image.src) {
      <img loading="lazy" [src]="image.src" [alt]="image.alt" />
    }
  </div>`,
})
export class ImageGallery {
  images = input.required<ProjectImage[]>();
}
@Component({
  selector: 'app-results-section',
  imports: [MetricCard, ImageGallery],
  template: `@let p = project();
    @if (p.results || p.metrics.length) {
      <h2>Results</h2>
      <p>{{ p.results }}</p>
      @for (metric of p.metrics; track metric.label) {
        <app-metric-card [metric]="metric" />
      }
    }
    @if (p.lessonsLearned) {
      <h2>Technical findings</h2>
      <p>{{ p.lessonsLearned }}</p>
    }
    @if (p.images.length) {
      <app-image-gallery [images]="p.images" />
    }`,
})
export class ResultsSection {
  project = input.required<Project>();
}
