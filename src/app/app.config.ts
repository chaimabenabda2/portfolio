import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withHashLocation,
  withInMemoryScrolling,
  TitleStrategy,
  RouterStateSnapshot,
} from '@angular/router';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { routes } from './app.routes';
import { profile } from './data/profile';
import { projects } from './data/projects';
@Injectable()
class PortfolioTitle extends TitleStrategy {
  private title = inject(Title);
  private meta = inject(Meta);
  override updateTitle(state: RouterStateSnapshot) {
    const route = state.root.firstChild;
    const id = route?.paramMap.get('id');
    const project = projects.find((p) => p.id === id);
    const name = id ? (project?.title ?? 'Project not found') : this.buildTitle(state);
    const title = name + ' | ' + profile.name;
    const description = project?.overview ?? route?.data['description'] ?? profile.summary[0];
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
  }
}
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withHashLocation(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
    { provide: TitleStrategy, useClass: PortfolioTitle },
  ],
};
