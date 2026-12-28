import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { projects } from '../../data/projects';
import { ProjectCard } from './project-card';
it('links each card to its own case study', () => {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  for (const project of projects) {
    const fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', project);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a').href).toContain('/projects/' + project.id);
  }
});
