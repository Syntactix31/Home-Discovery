import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousingService } from '../housing-service';
import { HousingLocationInfo } from '../housinglocation';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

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

          <form [formGroup]="applyForm" (submit)="submitApplication()" class="p-4 border-2 border-[var(--primary-colour)] border-l-0 rounded-r-2xl sm:mr-20">
            <label for="first-name" class="!text-[var(--primary-colour)]">First Name</label>
            <input id="first-name" type="text" formControlName="firstName" class="!text-sm !font-bold" maxLength=50 required />
            
            <label for="last-name" class="!text-[var(--primary-colour)]">Last Name</label>
            <input id="last-name" type="text" formControlName="lastName" class="!text-sm !font-bold" maxLength=50 required />

            <label for="email" class="!text-[var(--primary-colour)]">Email</label>
            <input id="email" type="email" formControlName="email" class="!text-sm !font-bold" maxLength=100 required />
            
            <button type type="submit" [disabled]="applyForm.invalid" class="primary hover:cursor-pointer active:scale-95 mt-5">Apply Now</button>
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
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    email: new FormControl('', Validators.required),

  });

  constructor() {
    const housingLocationId = Number(this.route.snapshot.params['id']);

    this.housingLocation = this.housingService.getHousingLocationById(housingLocationId);

  }

  submitApplication() {
    if(this.applyForm.invalid) return;

    this.housingService.submitApplication(
      this.applyForm.value.firstName ?? '',
      this.applyForm.value.lastName ?? '',
      this.applyForm.value.email ?? '',

    );

    this.resetFields();
  }

  resetFields() {
    this.applyForm.reset({
      firstName: '',
      lastName: '',
      email: '',

    });

  }

}


