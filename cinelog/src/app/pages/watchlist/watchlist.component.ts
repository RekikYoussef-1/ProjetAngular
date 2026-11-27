import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilmService } from '../../services/film.service';
import { FilmListComponent } from '../../components/film-list/film-list.component';
import { map } from 'rxjs';

@Component({
  selector: 'app-watchlist-page',
  standalone: true,
  imports: [CommonModule, FilmListComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 class="text-3xl font-extrabold text-slate-900">◷ Watchlist</h1>
        <p class="text-slate-500 mt-2">
          Films you plan to watch.
        </p>
      </div>
      <app-film-list [films]="(films$ | async) ?? []" statusFilter="watchlist" />
    </div>
  `,
})
export class WatchlistPageComponent {
  private filmService = inject(FilmService);
  films$ = this.filmService.films$.pipe(
    map(films => films.filter(film => film.status === 'watchlist')),
  );
}

