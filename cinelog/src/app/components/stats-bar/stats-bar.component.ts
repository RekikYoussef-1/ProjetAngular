import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilmService } from '../../services/film.service';

@Component({
  selector: 'app-stats-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 animate-fade-in">
      @for (stat of stats; track stat.label) {
        <div class="card p-4 text-center">
          <div class="text-2xl font-extrabold text-teal-700">{{ stat.value }}</div>
          <div class="text-xs text-teal-500 mt-0.5 font-medium uppercase tracking-wide">{{ stat.label }}</div>
        </div>
      }
    </div>
  `,
})
export class StatsBarComponent {
  private filmService = inject(FilmService);

  get stats() {
    const s = this.filmService.getStats();
    return [
      { label: 'Watched',   value: s.totalWatched },
      { label: 'Watchlist', value: s.watchlistCount },
      { label: 'Dropped',   value: s.droppedCount },
      { label: 'Avg ★',    value: s.avgRating || '—' },
      { label: 'Hours',     value: s.totalHours + 'h' },
    ];
  }
}

