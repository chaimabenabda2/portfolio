import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { localizationPapers } from '../../data/publications';
import { ProjectGallery } from '../../shared/project-gallery';
import { PublicationCard } from '../../shared/publication-card';
import { SectionTitle } from '../../shared/section-title/section-title';
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  imports: [RouterLink, ProjectGallery, PublicationCard, SectionTitle],
})
export class Home {
  profile = profile;
  featured = projects.filter((p) =>
    ['foam-scanner', 'weed-detection', 'indoor-localization'].includes(p.id),
  );
  papers = localizationPapers;
}
