import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilmService } from '../../services/film.service';
import { map } from 'rxjs';

@Component({
  selector: 'app-stats-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (stats$ | async; as stats) {
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 animate-fade-in">
        @for (stat of stats; track stat.label) {
          <div class="card p-5 text-center hover:shadow-md transition-shadow duration-200">
            <div class="text-2xl font-extrabold text-indigo-600">{{ stat.value }}</div>
            <div class="text-xs text-slate-400 mt-1 font-medium uppercase tracking-wide">{{ stat.label }}</div>
          </div>
        }
      </div>
    }
  `,
})
export class StatsBarComponent {
  private readonly filmService = inject(FilmService);
  readonly stats$ = this.filmService.films$.pipe(
    map(films => {
      const stats = this.filmService.getStats(films);
      return [
        { label: 'Watched', value: stats.totalWatched },
        { label: 'Watchlist', value: stats.watchlistCount },
        { label: 'Dropped', value: stats.droppedCount },
        { label: 'Avg ★', value: stats.avgRating || '—' },
        { label: 'Hours', value: `${stats.totalHours}h` },
      ];
    }),
  );
}

