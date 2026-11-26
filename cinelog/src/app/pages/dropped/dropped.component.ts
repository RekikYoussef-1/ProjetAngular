import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilmService } from '../../services/film.service';
import { FilmListComponent } from '../../components/film-list/film-list.component';

@Component({
  selector: 'app-dropped-page',
  standalone: true,
  imports: [CommonModule, FilmListComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 class="text-3xl font-extrabold text-teal-900">✗ Dropped</h1>
        <p class="text-teal-600 mt-1">Films you started but decided not to finish.</p>
      </div>
      <app-film-list [films]="films" statusFilter="dropped" />
    </div>
  `,
})
export class DroppedPageComponent {
  private filmService = inject(FilmService);
  films = this.filmService.getDropped();
}

