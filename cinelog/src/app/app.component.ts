import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <div class="min-h-screen bg-teal-50">
      <app-navbar />
      <main class="pb-16">
        <router-outlet />
      </main>
      <footer class="border-t border-teal-100 bg-white py-5 text-center text-sm text-teal-400">
        CineLog — Your personal film diary &middot; Built with Angular 17 + Tailwind CSS
      </footer>
    </div>
  `,
})
export class AppComponent {}
