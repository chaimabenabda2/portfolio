import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {
  links = ['Home', 'About', 'Projects', 'Experience', 'Skills', 'Research', 'Education'].map(
    (title) => ({ title, path: title === 'Home' ? '/' : '/' + title.toLowerCase() }),
  );
}
