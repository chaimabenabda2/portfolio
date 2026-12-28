import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';

import { appConfig } from './app.config';
import { App } from './app';
import { projects } from './data/projects';
import { profile } from './data/profile';
import { PublicationCard } from './shared/publication-card';
import { localizationPapers } from './data/publications';

beforeEach(() => {
  TestBed.configureTestingModule({ providers: appConfig.providers });
});
it('renders navigation and only configured footer links', () => {
  const fixture = TestBed.createComponent(App);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelectorAll('nav a').length).toBe(8);
  expect(fixture.nativeElement.querySelectorAll('footer a').length).toBe(
    1 + [profile.cvUrl, profile.linkedinUrl, profile.githubUrl].filter(Boolean).length,
  );
});
it('renders each route, case study, next and related links, and missing pages', async () => {
  const h = await RouterTestingHarness.create();
  for (const path of ['', 'about', 'education', 'experience', 'skills', 'research', 'projects']) {
    await h.navigateByUrl('/' + path);
    expect(h.routeNativeElement?.querySelector('h1')).toBeTruthy();
    expect(document.title).toContain(profile.name);
  }
  for (const p of projects) {
    await h.navigateByUrl('/projects/' + p.id);
    const el = h.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain(p.title);
    expect(document.title).toContain(p.title);
    expect(el.querySelectorAll('ol li')).toHaveLength(p.architecture.length);
    expect(el.querySelectorAll('app-publication-card')).toHaveLength(p.publications?.length ?? 0);
    expect(el.querySelector('.next')).toBeTruthy();
    expect(el.querySelector('app-project-card a')?.getAttribute('href')).not.toContain(p.id);
  }
  await h.navigateByUrl('/projects/missing');
  expect(h.routeNativeElement?.textContent).toContain('Project not found');
  await h.navigateByUrl('/missing');
  expect(h.routeNativeElement?.textContent).toContain('Page not found');
});
it('combines search, category and type, then resets', async () => {
  const h = await RouterTestingHarness.create('/projects');
  const el = h.routeNativeElement!;
  const cards = () => el.querySelectorAll('app-project-card').length;
  function enter(control: HTMLInputElement | HTMLSelectElement, value: string) {
    control.value = value;
    control.dispatchEvent(new Event(control.tagName === 'INPUT' ? 'input' : 'change'));
    h.detectChanges();
  }
  const [category, type] = Array.from(el.querySelectorAll('select'));
  for (const term of ['Foil', ' optuna ', 'feasibility study']) {
    enter(el.querySelector('input')!, term);
    expect(cards()).toBe(1);
  }
  enter(category, 'Computer Vision');
  expect(cards()).toBe(1);
  enter(type, 'Academic');
  expect(cards()).toBe(0);
  expect(el.textContent).toContain('No matches');
  el.querySelector('button')!.click();
  h.detectChanges();
  expect(cards()).toBe(projects.length);
});
it('hides absent publication links and supports reviewed links', () => {
  const f = TestBed.createComponent(PublicationCard);
  f.componentRef.setInput('paper', { ...localizationPapers[0], url: undefined, doi: undefined });
  f.detectChanges();
  expect(f.nativeElement.querySelector('a')).toBeNull();
  f.componentRef.setInput('paper', { ...localizationPapers[0], url: 'https://example.org' });
  f.detectChanges();
  expect(f.nativeElement.querySelector('a').hostname).toBe('example.org');
});
