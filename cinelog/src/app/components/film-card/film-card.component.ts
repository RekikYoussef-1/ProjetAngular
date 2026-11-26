import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Film } from '../../models/film.model';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { RuntimePipe } from '../../pipes/runtime.pipe';
import { OverdueDirective } from '../../directives/overdue.directive';
import { TooltipDirective } from '../../directives/tooltip.directive';
import { isOverdueDate } from '../../utils/date.utils';

@Component({
  selector: 'app-film-card',
  standalone: true,
  imports: [CommonModule, RouterModule, TruncatePipe, RuntimePipe, OverdueDirective, TooltipDirective],
  template: `
    <div
      class="card flex flex-col h-full border-2 transition-all duration-200
             hover:shadow-md hover:-translate-y-0.5 animate-slide-up"
      appOverdue
      [dueDate]="film.dueDate"
      [done]="film.status !== 'watchlist'"
    >
      <!-- Poster strip -->
      <div
        class="h-2 rounded-t-2xl"
        [style.background]="film.posterColor"
      ></div>

      <!-- Card body -->
      <div class="flex flex-col flex-1 p-5 gap-3">
        <!-- Header row -->
        <div class="flex items-start justify-between gap-2">
          <div class="flex-1 min-w-0">
            <h3 class="font-bold text-teal-900 text-base leading-tight truncate"
                [title]="film.title">
              {{ film.title }}
            </h3>
            <p class="text-xs text-teal-600 mt-0.5">
              {{ film.director }} &middot; {{ film.year }}
            </p>
          </div>
          <span class="badge shrink-0"
                [class]="genreBadgeClass">
            {{ film.genre }}
          </span>
        </div>

        <!-- Description with tooltip (TooltipDirective on host span) -->
        <p class="text-sm text-teal-700 leading-relaxed">
          <span
            class="cursor-help"
            [appTooltip]="film.description"
          >{{ film.description | truncate:90 }}</span>
        </p>

        <!-- Tags -->
        @if (film.tags.length) {
          <div class="flex flex-wrap gap-1.5">
            @for (tag of film.tags; track tag) {
              <span class="badge bg-teal-50 text-teal-600 border border-teal-200">
                #{{ tag }}
              </span>
            }
          </div>
        }

        <!-- Footer row -->
        <div class="flex items-center justify-between mt-auto pt-2 border-t border-teal-50">
          <!-- Rating stars -->
          <div
            class="stars flex gap-0.5"
            [attr.aria-label]="'Rating: ' + (film.rating ?? 0) + ' out of 5'"
          >
            @for (i of [1,2,3,4,5]; track i) {
              <span [class.empty]="!film.rating || i > film.rating">&#9733;</span>
            }
          </div>

          <!-- Runtime -->
          <span class="text-xs text-teal-500 font-medium">
            {{ film.runtime | runtime }}
          </span>
        </div>

        <!-- Status + due date -->
        <div class="flex items-center justify-between">
          <span class="badge" [class]="statusBadgeClass">
            {{ statusLabel }}
          </span>
          @if (film.dueDate && film.status === 'watchlist') {
            <span class="text-xs font-medium"
                  [class]="isOverdue ? 'text-red-600' : 'text-teal-500'">
              {{ isOverdue ? '&#9888; Overdue' : 'Due' }} {{ film.dueDate | date:'MMM d' }}
            </span>
          }
        </div>
      </div>
    </div>
  `,
})
export class FilmCardComponent {
  @Input({ required: true }) film!: Film;

  get isOverdue(): boolean {
    return isOverdueDate(this.film.dueDate, this.film.status !== 'watchlist');
  }

  get genreBadgeClass(): string {
    const map: Record<string, string> = {
      'Sci-Fi':      'bg-indigo-100 text-indigo-700',
      'Drama':       'bg-teal-100 text-teal-700',
      'Thriller':    'bg-orange-100 text-orange-700',
      'Horror':      'bg-red-100 text-red-700',
      'Comedy':      'bg-yellow-100 text-yellow-700',
      'Romance':     'bg-pink-100 text-pink-700',
      'Documentary': 'bg-green-100 text-green-700',
      'Animation':   'bg-purple-100 text-purple-700',
      'Crime':       'bg-gray-100 text-gray-700',
      'Action':      'bg-red-100 text-red-700',
    };
    return map[this.film.genre] ?? 'bg-teal-100 text-teal-700';
  }

  get statusBadgeClass(): string {
    const map: Record<string, string> = {
      watched:   'bg-teal-100 text-teal-700',
      watchlist: 'bg-orange-100 text-orange-700',
      dropped:   'bg-gray-100 text-gray-500',
    };
    return map[this.film.status] ?? '';
  }

  get statusLabel(): string {
    const map: Record<string, string> = {
      watched:   '✓ Watched',
      watchlist: '◷ Watchlist',
      dropped:   '✗ Dropped',
    };
    return map[this.film.status] ?? this.film.status;
  }
}
