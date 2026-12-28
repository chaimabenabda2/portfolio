import { Component, model } from '@angular/core';
import { categories, types } from '../core/models/project.model';
@Component({
  selector: 'app-project-filter',
  template: `<div class="filters">
    <label
      >Search projects<input
        type="search"
        placeholder="Title, technology or description"
        #q
        [value]="query()"
        (input)="query.set(q.value)"
    /></label>
    <label
      >Category<select #c [value]="category()" (change)="category.set(c.value)">
        <option value="">All categories</option>
        @for (item of categories; track item) {
          <option>{{ item }}</option>
        }
      </select></label
    >
    <label
      >Project type<select #t [value]="type()" (change)="type.set(t.value)">
        <option value="">All types</option>
        @for (item of types; track item) {
          <option>{{ item }}</option>
        }
      </select></label
    >
    <button (click)="query.set(''); category.set(''); type.set('')">Reset</button>
  </div>`,
})
export class ProjectFilter {
  categories = categories;
  types = types;
  query = model('');
  category = model('');
  type = model('');
}
