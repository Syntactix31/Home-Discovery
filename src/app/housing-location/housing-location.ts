import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HousingLocationInfo } from '../housinglocation';

@Component({
  imports: [RouterLink],
  selector: 'app-housing-location',
  styleUrl: './housing-location.css',
  template: `
  <a [routerLink]="['/details', housingLocation().id]" class="house-card" >
    <section class="listing">
      <img class="listing-photo" [src]="housingLocation().photo" alt="Exterior photo of {{ housingLocation().name}}" crossorigin />

      <h2 class="listing-heading">{{ housingLocation().name }}</h2>
      
      <p class="listing-location">{{ housingLocation().city }}, {{ housingLocation().state }}</p>

      <span class="learn-more justify-end flex gap-1 hover:gap-2">
        <p class="learn-more-text">Learn More</p><span>&rsaquo;</span>
      </span>
    </section>
  </a>
  `,
})
export class HousingLocation {
  housingLocation = input.required<HousingLocationInfo>();

}



