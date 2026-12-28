import { Component } from '@angular/core';
import { SKILL_CATEGORIES } from '../../data/skills';
import { SkillCard } from '../../shared/skill-card/skill-card';
@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  imports: [SkillCard],
})
export class Skills {
  groups = SKILL_CATEGORIES;
}
