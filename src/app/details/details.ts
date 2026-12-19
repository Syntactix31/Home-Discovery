import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousingService } from '../housing-service';
import { HousingLocationInfo } from '../housinglocation';

@Component({
  imports: [],
  selector: 'app-details',
  styleUrl: './details.css',
  template: `
    <article class="min-lg:flex min-lg:justify-center min-lg:gap-20 min-lg:flex-row-reverse" >
      <img class="listing-photo min-lg:mr-5 min-lg:mt-6" [src]="housingLocation?.photo" alt="Exterior photo of {{ housingLocation?.name }}"
      crossorigin />

      <div class="housing-info max-[500px]:ml-0 min-[500px]:ml-4 min-lg:ml-10">
        <section class="listing-description">
          <h2 class="listing-heading">{{ housingLocation?.name }}</h2>
          <p class="listing-location">{{ housingLocation?.city }}, {{ housingLocation?.state }}</p>
        </section>

        <section class="listing-features min-lg:mt-10">
          <h2 class="section-heading">About this housing location</h2>
          
          <ul>
            <li>Units available: {{ housingLocation?.availableUnits }}</li>
            <li>Does this location have wifi: {{ housingLocation?.wifi }}</li>
            <li>Does this location have laundry: {{ housingLocation?.laundry }}</li>
          </ul>

        </section>
      </div>

    </article>
    
  `,
})
export class Details {
  route: ActivatedRoute = inject(ActivatedRoute);

  housingService = inject(HousingService);
  housingLocation: HousingLocationInfo | undefined;

  constructor() {
    const housingLocationId = Number(this.route.snapshot.params['id']);

    this.housingLocation = this.housingService.getHousingLocationById(housingLocationId);

  }

}