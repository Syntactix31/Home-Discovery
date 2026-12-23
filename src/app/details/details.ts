import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousingService } from '../housing-service';
import { HousingLocationInfo } from '../housinglocation';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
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

        <section class="listing-apply mb-10">
          <h2 class="section-heading font-bold">Apply now to live here!</h2>

          <form [formGroup]="applyForm" (submit)="submitApplication()">
            <label for="first-name" class="!text-[var(--primary-colour)]">First Name</label>
            <input id="first-name" type="text" formControlName="firstName" class="!text-sm !font-bold" />
            
            <label for="last-name" class="!text-[var(--primary-colour)]">Last Name</label>
            <input id="last-name" type="text" formControlName="lastName" class="!text-sm !font-bold" />

            <label for="email" class="!text-[var(--primary-colour)]">Email</label>
            <input id="email" type="email" formControlName="email" class="!text-sm !font-bold" />
            
            <button type type="submit" class="primary hover:cursor-pointer active:scale-95">Apply Now</button>
          </form>

        </section>

      </div>

    </article>
    
  `,
})
export class Details {
  // NOTE: ADD ANIMATED BUTTON FOR DROPDOWN FORM - IT SHOULDN'T DISPLAY IMMEDIATELY

  route: ActivatedRoute = inject(ActivatedRoute);

  housingService = inject(HousingService);
  housingLocation: HousingLocationInfo | undefined;

  applyForm = new FormGroup ({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    email: new FormControl(''),

  });

  constructor() {
    const housingLocationId = Number(this.route.snapshot.params['id']);

    this.housingLocation = this.housingService.getHousingLocationById(housingLocationId);

  }

  submitApplication() {
    this.housingService.submitApplication(
      this.applyForm.value.firstName ?? '',
      this.applyForm.value.lastName ?? '',
      this.applyForm.value.email ?? '',

    );
  }

}


