import { Component } from '@angular/core';
import { profile } from '../../data/profile';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  imports: [RouterLink],
})
export class Footer {
  profile = profile;
}
