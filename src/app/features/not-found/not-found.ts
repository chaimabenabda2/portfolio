import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  template:
    '<section class="container page-section"><small>Error 404</small><h1>Page not found</h1><p>This address does not match a portfolio page.</p><a routerLink="/">Return home</a> · <a routerLink="/projects">Browse projects</a></section>',
})
export class NotFound {}
