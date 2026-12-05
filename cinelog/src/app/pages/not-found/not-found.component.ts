import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterModule],
  template: `
    <section class="mx-auto max-w-xl px-4 py-20 text-center">
      <p class="text-sm font-bold uppercase tracking-widest text-indigo-600">404</p>
      <h1 class="mt-3 text-3xl font-extrabold text-slate-900">Page not found</h1>
      <p class="mt-3 text-slate-600">The page you requested doesn't exist.</p>
      <a routerLink="/" class="btn-primary mt-7 inline-flex">Back to CineLog</a>
    </section>
  `,
})
export class NotFoundPageComponent {}
