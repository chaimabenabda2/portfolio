import { Component } from '@angular/core';

import { profile, interests, expertise } from '../../data/profile';
import { ExpertiseCard } from '../../shared/expertise-card';
@Component({
  selector: 'app-about',
  imports: [ExpertiseCard],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  profile = profile;
  interests = interests;
  expertise = expertise;
}
