import { Component, signal } from '@angular/core';
import { Home } from './home/home';

@Component({
  imports: [Home],  // RouterOutlet
  selector: 'app-root',
  styleUrl: './app.css',
  // templateUrl: './app.html',
  template: ` 
    <main>
      <header class="brand-name">
        <img class="brand-logo" src="logo.svg" alt="logo" aria-hidden="true" />
      </header>
      <section class="content">
        <app-home />
      </section>
    </main>
  
  `,
})
export class App {
  protected readonly title = signal('home-discovery');
}

