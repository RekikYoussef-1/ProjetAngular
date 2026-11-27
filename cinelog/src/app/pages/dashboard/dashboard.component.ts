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
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <!-- Hero header -->
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div>
          <h1 class="text-3xl font-extrabold text-slate-900">
            Your Film Diary
          </h1>
          <p class="text-slate-500 mt-2">
            Track every film you watch, want to watch, or abandoned.
          </p>
        </div>
        <div class="flex gap-3">
          <a routerLink="/films/new" class="btn-primary text-sm">
            + Add a film
          </a>
        </div>
      </div>

      <!-- Stats -->
      <app-stats-bar />

      <!-- Divider -->
      <div class="flex items-center gap-4">
        <div class="flex-1 h-px bg-slate-200"></div>
        <span class="text-sm font-semibold text-slate-400 uppercase tracking-widest">All Films</span>
        <div class="flex-1 h-px bg-slate-200"></div>
      </div>

      <!-- Film list -->
      <app-film-list [films]="(films$ | async) ?? []" />
    </div>
  `,
})
export class DashboardComponent {
  private filmService = inject(FilmService);
  films$ = this.filmService.films$;
}

