import { Component } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';


@Component({
  imports: [HousingLocation],
  selector: 'app-home',
  styleUrl: './home.css',
  template: `
    <section>
      <form class="search-form">
        <input type="text" placeholder="Filter by city" maxLength="50" />
        <button class="primary" type="button">Search</button>
      </form>
    </section>
    <section class="results">
      <app-housing-location />
    </section>
  
  `
})
export class Home {}


