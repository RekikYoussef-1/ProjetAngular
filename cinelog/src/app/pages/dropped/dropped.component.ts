import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilmService } from '../../services/film.service';
import { FilmListComponent } from '../../components/film-list/film-list.component';

@Component({
  selector: 'app-dropped-page',
  standalone: true,
  imports: [CommonModule, FilmListComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 class="text-3xl font-extrabold text-slate-900">✗ Dropped</h1>
        <p class="text-slate-500 mt-2">Films you started but decided not to finish.</p>
      </div>
      <app-film-list [films]="films()" statusFilter="dropped" />
    </div>
  `,
})
export class DroppedPageComponent {
  private readonly filmService = inject(FilmService);
  readonly films = computed(() => this.filmService.films().filter(film => film.status === 'dropped'));
}

