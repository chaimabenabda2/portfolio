import { Component, input } from '@angular/core';
import type { ArchitectureStep } from '../core/models/project.model';
@Component({
  selector: 'app-architecture-diagram',
  template: `<h2>Conceptual architecture</h2>
    <p>Illustrative workflow · pending review</p>
    <ol class="pipeline">
      @for (step of steps(); track $index) {
        <li>{{ step.label }}</li>
      }
    </ol>`,
})
export class ArchitectureDiagram {
  steps = input.required<ArchitectureStep[]>();
}
