import { Component, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { finalize } from 'rxjs';
import { CanDeactivateForm } from '../../core/guards/unsaved-changes.guard';
import { FilmInput, Genre, WatchStatus } from '../../models/film.model';
import { FilmService } from '../../services/film.service';

interface TemplateFilmDraft {
  title: string;
  director: string;
  year: number;
  genre: Genre;
  status: WatchStatus;
  rating: number | null;
  watchedDate: string;
  runtime: number;
}

@Component({
  selector: 'app-template-film-form-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <a routerLink="/films/new" class="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
        ← Back to the reactive form
      </a>
      <h1 class="mt-5 text-3xl font-extrabold text-slate-900">Template-driven form demo</h1>
      <p class="mt-2 text-slate-500">A compact film form using ngForm and ngModel.</p>

      @if (successMessage) {
        <p class="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800" role="status">
          {{ successMessage }}
        </p>
      }
      @if (errorMessage) {
        <p class="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
          {{ errorMessage }}
        </p>
      }

      <form #filmForm="ngForm" class="card mt-8 space-y-6 p-6 sm:p-8" (ngSubmit)="save(filmForm)">
        <div class="grid gap-5 sm:grid-cols-2">
          <label class="block text-sm font-semibold text-slate-700">
            Title <span class="text-red-600">*</span>
            <input
              class="input mt-1"
              [class.border-red-500]="title.invalid && (title.touched || title.dirty)"
              [class.border-emerald-500]="title.valid && (title.touched || title.dirty)"
              [(ngModel)]="draft.title"
              #title="ngModel"
              name="title"
              required
              minlength="3"
              maxlength="100"
              autocomplete="off"
            >
            @if (title.invalid && (title.touched || title.dirty)) {
              <span class="mt-1 block text-xs text-red-700">
                @if (title.hasError('required')) { Enter a title. }
                @else if (title.hasError('minlength')) { Use at least 3 characters. }
                @else if (title.hasError('maxlength')) { Use no more than 100 characters. }
              </span>
            }
          </label>

          <label class="block text-sm font-semibold text-slate-700">
            Director <span class="text-red-600">*</span>
            <input
              class="input mt-1"
              [class.border-red-500]="director.invalid && (director.touched || director.dirty)"
              [class.border-emerald-500]="director.valid && (director.touched || director.dirty)"
              [(ngModel)]="draft.director"
              #director="ngModel"
              name="director"
              required
              maxlength="100"
              autocomplete="off"
            >
            @if (director.invalid && (director.touched || director.dirty)) {
              <span class="mt-1 block text-xs text-red-700">Enter the director's name.</span>
            }
          </label>

          <label class="block text-sm font-semibold text-slate-700">
            Release year <span class="text-red-600">*</span>
            <input
              class="input mt-1"
              type="number"
              [(ngModel)]="draft.year"
              #year="ngModel"
              name="year"
              required
              min="1888"
              [max]="maxYear"
            >
            @if (year.invalid && (year.touched || year.dirty)) {
              <span class="mt-1 block text-xs text-red-700">Enter a year from 1888 to {{ maxYear }}.</span>
            }
          </label>

          <label class="block text-sm font-semibold text-slate-700">
            Genre <span class="text-red-600">*</span>
            <select class="input mt-1" [(ngModel)]="draft.genre" name="genre" required>
              @for (genre of genres; track genre) {
                <option [ngValue]="genre">{{ genre }}</option>
              }
            </select>
          </label>

          <label class="block text-sm font-semibold text-slate-700">
            Status <span class="text-red-600">*</span>
            <select class="input mt-1" [(ngModel)]="draft.status" name="status" required>
              <option value="watchlist">Want to watch</option>
              <option value="watched">Watched</option>
              <option value="dropped">Dropped</option>
            </select>
          </label>

          <label class="block text-sm font-semibold text-slate-700">
            Runtime (minutes) <span class="text-red-600">*</span>
            <input class="input mt-1" type="number" [(ngModel)]="draft.runtime" name="runtime" required min="1" max="600">
          </label>

          @if (draft.status === 'watched') {
            <label class="block text-sm font-semibold text-slate-700">
              Date watched
              <input class="input mt-1" type="date" [(ngModel)]="draft.watchedDate" name="watchedDate">
            </label>
            <label class="block text-sm font-semibold text-slate-700">
              Rating (1–5)
              <input class="input mt-1" type="number" [(ngModel)]="draft.rating" name="rating" min="1" max="5">
            </label>
          }
        </div>

        <div class="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-6">
          <a routerLink="/" class="btn-secondary">Cancel</a>
          <button class="btn-primary" type="submit" [disabled]="saving || filmForm.invalid">
            {{ saving ? 'Saving…' : 'Add film' }}
          </button>
        </div>
      </form>
    </div>
  `,
})
export class TemplateFilmFormPageComponent implements CanDeactivateForm {
  private readonly filmService = inject(FilmService);
  @ViewChild('filmForm') private form?: NgForm;

  readonly genres: Genre[] = [
    'Drama', 'Comedy', 'Thriller', 'Horror', 'Sci-Fi',
    'Action', 'Romance', 'Documentary', 'Animation', 'Crime',
  ];
  readonly maxYear = new Date().getFullYear() + 10;

  draft = this.createDraft();
  saving = false;
  successMessage = '';
  errorMessage = '';

  canDeactivate(): boolean {
    if (this.saving) return false;
    return !this.form?.dirty || window.confirm('You have unsaved changes. Leave this page?');
  }

  save(form: NgForm): void {
    if (form.invalid || this.saving) {
      form.control.markAllAsTouched();
      return;
    }

    const film: FilmInput = {
      title: this.draft.title.trim(),
      director: this.draft.director.trim(),
      year: this.draft.year,
      genre: this.draft.genre,
      rating: this.draft.status === 'watched' ? this.draft.rating : null,
      status: this.draft.status,
      watchedDate: this.draft.status === 'watched'
        ? this.draft.watchedDate || this.today()
        : null,
      dueDate: null,
      description: '',
      posterColor: '#0f766e',
      tags: [],
      runtime: this.draft.runtime,
    };

    this.saving = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.filmService.addFilm(film).pipe(
      finalize(() => this.saving = false),
    ).subscribe({
      next: () => {
        this.draft = this.createDraft();
        form.resetForm(this.draft);
        this.successMessage = 'Film added successfully.';
      },
      error: (error: unknown) => {
        this.errorMessage = 'Could not add this film. Please try again.';
        console.error('Could not save film from template-driven form.', error);
      },
    });
  }

  private createDraft(): TemplateFilmDraft {
    return {
      title: '',
      director: '',
      year: new Date().getFullYear(),
      genre: 'Drama',
      status: 'watchlist',
      rating: null,
      watchedDate: '',
      runtime: 90,
    };
  }

  private today(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
