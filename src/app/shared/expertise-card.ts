import { Component, input } from '@angular/core';
import type { Expertise } from '../data/profile';
@Component({
  selector: 'app-expertise-card',
  template:
    '<article class="panel"><h3>{{area().title}}</h3><p>{{area().description}}</p></article>',
})
export class ExpertiseCard {
  area = input.required<Expertise>();
}
