import { Component } from '@angular/core';
import { localizationPapers } from '../../data/publications';
import { PublicationCard } from '../../shared/publication-card';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-research',
  templateUrl: './research.html',
  styleUrl: './research.scss',
  imports: [PublicationCard, RouterLink],
})
export class Research {
  papers = localizationPapers;
}
