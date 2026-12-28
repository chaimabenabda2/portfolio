import { Component } from '@angular/core';
import { EXPERIENCES } from '../../data/experience';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  experiences = EXPERIENCES;
}
