import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FilmService } from '../../services/film.service';
import { FilmListComponent } from '../../components/film-list/film-list.component';
import { StatsBarComponent } from '../../components/stats-bar/stats-bar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FilmListComponent, StatsBarComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <!-- Hero header -->
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 class="text-3xl font-extrabold text-teal-900">
            Your Film Diary
          </h1>
          <p class="text-teal-600 mt-1">
            Track every film you watch, want to watch, or abandoned.
          </p>
        </div>
        <div class="flex gap-3">
          <a routerLink="/watchlist" class="btn-accent text-sm">
            ◷ Watchlist
          </a>
          <a routerLink="/watched" class="btn-primary text-sm">
            ✓ All Watched
          </a>
        </div>
      </div>

      <!-- Stats -->
      <app-stats-bar />

      <!-- Divider -->
      <div class="flex items-center gap-4">
        <div class="flex-1 h-px bg-teal-100"></div>
        <span class="text-sm font-semibold text-teal-500 uppercase tracking-widest">All Films</span>
        <div class="flex-1 h-px bg-teal-100"></div>
      </div>

      <!-- Film list -->
      <app-film-list [films]="films" />
    </div>
  `,
})
export class DashboardComponent {
  private filmService = inject(FilmService);
  films = this.filmService.getAll();
}

