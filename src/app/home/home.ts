import { Component, inject } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { HousingLocationInfo } from '../housinglocation';
import { HousingService } from '../housing-service';

@Component({
  imports: [HousingLocation],
  selector: 'app-home',
  styleUrl: './home.css',
  template: `
    <section>
      <form class="search-form" (submit)="$event.preventDefault(); filterResults(filter.value)">
        <input type="text" placeholder="Filter by city" maxLength="50" #filter />
        <button class="primary active:scale-95 hover:cursor-pointer" type="submit">Search</button>
      </form>
    </section>
    <section class="results">
      @for (housingLocation of filteredLocationList; track $index) {
        <app-housing-location [housingLocation]="housingLocation" />
      }
    </section>
  
  `
})

export class Home {
  housingLocationList: HousingLocationInfo[] =[];
  filteredLocationList: HousingLocationInfo[] = [];

  housingService: HousingService = inject(HousingService);

  constructor() {
    this.housingLocationList = this.housingService.getAllHousingLocations();
    this.filteredLocationList = this.housingLocationList;

  }

  filterResults(text: string) {
    const query = text.trim().toLowerCase();

    if (!query) {
      this.filteredLocationList = this.housingLocationList;
      return;
    }

    this.filteredLocationList = this.housingLocationList.filter((housingLocation) =>
    [housingLocation.name, housingLocation.city, housingLocation.state].some(
      (value) => value?.toLowerCase().includes(query)
    ));
    
  }

}

