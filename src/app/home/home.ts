import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  template: `
    <section>
      <form class="search-form">
        <input type="text" placeholder="Filter by city" maxLength="50" />
        <button class="primary" type="button">Search</button>
      </form>
    </section>
  
  `
})
export class Home {}


