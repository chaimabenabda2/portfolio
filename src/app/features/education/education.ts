import { Component } from '@angular/core';
import { degrees, qualifications } from '../../data/education';
@Component({
  selector: 'app-education',
  templateUrl: './education.html',
  styleUrl: './education.scss',
  imports: [],
})
export class Education {
  degrees = degrees;
  qualifications = qualifications;
}
