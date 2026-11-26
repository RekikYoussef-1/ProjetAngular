import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilmService } from '../../services/film.service';
import { FilmListComponent } from '../../components/film-list/film-list.component';
import { map } from 'rxjs';

@Component({
  selector: 'app-watched-page',
  standalone: true,
  imports: [CommonModule, FilmListComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 class="text-3xl font-extrabold text-teal-900">✓ Watched</h1>
        <p class="text-teal-600 mt-1">Films you've completed and rated.</p>
      </div>
      <app-film-list [films]="(films$ | async) ?? []" statusFilter="watched" />
    </div>
  `,
})
export class WatchedPageComponent {
  private filmService = inject(FilmService);
  films$ = this.filmService.films$.pipe(
    map(films => films.filter(film => film.status === 'watched')),
  );
}

