import { Component, input } from '@angular/core';
import type { Publication } from '../core/models/publication.model';
@Component({
  selector: 'app-publication-card',
  template: `<article class="panel">
    <small>{{ paper().conference }} · pp. {{ paper().pages }}</small>
    <h3>{{ paper().title }}</h3>
    <p>{{ paper().authors }}</p>
    @if (paper().url; as url) {
      <a [href]="url">Read publication ↗</a>
    }
    @if (paper().doi; as doi) {
      <a [href]="'https://doi.org/' + doi">DOI {{ doi }}</a>
    }
  </article>`,
})
export class PublicationCard {
  paper = input.required<Publication>();
}
