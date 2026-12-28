import { Component } from '@angular/core';
import { input } from '@angular/core';
import type { SkillCategory } from '../../core/skills.model';
import { TechnologyTag } from '../technology-tag';
@Component({
  selector: 'app-skill-card',
  templateUrl: './skill-card.html',
  styleUrl: './skill-card.scss',
  imports: [TechnologyTag],
})
export class SkillCard {
  group = input.required<SkillCategory>();
}
