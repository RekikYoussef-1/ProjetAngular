import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { finalize } from 'rxjs';
import { CanDeactivateForm } from '../../core/guards/unsaved-changes.guard';
import { Film, FilmInput, Genre, WatchStatus } from '../../models/film.model';
import { FilmService } from '../../services/film.service';

@Component({
  selector: 'app-film-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <a routerLink="/" class="text-sm font-semibold text-indigo-600 hover:text-indigo-800">← Back to films</a>
      <h1 class="mt-5 text-3xl font-extrabold text-slate-900">{{ isEditing ? 'Edit film' : 'Add a film' }}</h1>
      <p class="mt-2 text-slate-500">Keep the details that make this film memorable.</p>
      <a routerLink="/films/template-form" class="mt-3 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-800">
        Open the template-driven form demo
      </a>

      @if (loadError) {
        <p class="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
          {{ loadError }}
        </p>
      } @else if (loadingFilm) {
        <p class="mt-5 text-slate-600" role="status">Loading film details…</p>
      } @else {
        <form class="card mt-8 space-y-6 p-6 sm:p-8" [formGroup]="form" (ngSubmit)="save()">
          <div class="grid gap-5 sm:grid-cols-2">
            <label class="block text-sm font-semibold text-slate-700">
              Title <span class="text-red-600">*</span>
              <input class="input mt-1" formControlName="title" maxlength="100" autocomplete="off">
              @if (form.controls.title.touched && form.controls.title.invalid) {
                <span class="mt-1 block text-xs text-red-700">Enter a title using at least one non-space character.</span>
              }
            </label>

            <label class="block text-sm font-semibold text-slate-700">
              Director <span class="text-red-600">*</span>
              <input class="input mt-1" formControlName="director" maxlength="100" autocomplete="off">
              @if (form.controls.director.touched && form.controls.director.invalid) {
                <span class="mt-1 block text-xs text-red-700">Enter a director using at least one non-space character.</span>
              }
            </label>

            <label class="block text-sm font-semibold text-slate-700">
              Release year <span class="text-red-600">*</span>
              <input class="input mt-1" type="number" formControlName="year" min="1888" [max]="maxYear">
              @if (form.controls.year.touched && form.controls.year.invalid) {
                <span class="mt-1 block text-xs text-red-700">Enter a year from 1888 to {{ maxYear }}.</span>
              }
            </label>

            <label class="block text-sm font-semibold text-slate-700">
              Genre <span class="text-red-600">*</span>
              <select class="input mt-1" formControlName="genre">
                @for (genre of genres; track genre) {
                  <option [value]="genre">{{ genre }}</option>
                }
              </select>
            </label>

            <label class="block text-sm font-semibold text-slate-700">
              Status <span class="text-red-600">*</span>
              <select class="input mt-1" formControlName="status">
                <option value="watchlist">Want to watch</option>
                <option value="watched">Watched</option>
                <option value="dropped">Dropped</option>
              </select>
            </label>

            @if (form.controls.status.value === 'watched') {
              <label class="block text-sm font-semibold text-slate-700">
                Rating (1–5)
                <input class="input mt-1" type="number" formControlName="rating" min="1" max="5" step="1">
                @if (form.controls.rating.touched && form.controls.rating.invalid) {
                  <span class="mt-1 block text-xs text-red-700">Rating must be between 1 and 5.</span>
                }
              </label>
              <label class="block text-sm font-semibold text-slate-700">
                Date watched
                <input class="input mt-1" type="date" formControlName="watchedDate" [max]="today()">
                @if (form.controls.watchedDate.touched && form.controls.watchedDate.hasError('futureDate')) {
                  <span class="mt-1 block text-xs text-red-700">A watch date cannot be in the future.</span>
                }
                @if (form.controls.watchedDate.touched && form.hasError('watchedDateRequired')) {
                  <span class="mt-1 block text-xs text-red-700">Enter the date you watched this film.</span>
                }
              </label>
            }

            @if (form.controls.status.value === 'watchlist') {
              <label class="block text-sm font-semibold text-slate-700">
                Planned watch date
                <input class="input mt-1" type="date" formControlName="dueDate">
              </label>
            }

            <label class="block text-sm font-semibold text-slate-700">
              Runtime (minutes) <span class="text-red-600">*</span>
              <input class="input mt-1" type="number" formControlName="runtime" min="1" max="600">
              @if (form.controls.runtime.touched && form.controls.runtime.invalid) {
                <span class="mt-1 block text-xs text-red-700">Runtime must be between 1 and 600 minutes.</span>
              }
            </label>

            <label class="block text-sm font-semibold text-slate-700">
              Poster accent
              <input class="mt-2 block h-10 w-16 cursor-pointer rounded-lg border border-slate-300 bg-white p-1"
                     type="color" formControlName="posterColor">
            </label>
          </div>

          <label class="block text-sm font-semibold text-slate-700">
            Description
            <textarea class="input mt-1 min-h-24 resize-y" formControlName="description" maxlength="600"></textarea>
          </label>

          <label class="block text-sm font-semibold text-slate-700">
            Tags <span class="font-normal text-slate-400">(comma-separated)</span>
            <input class="input mt-1" formControlName="tags" placeholder="comfort-watch, sci-fi">
          </label>

          <div class="flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-6">
            <a routerLink="/" class="btn-secondary">Cancel</a>
            <button class="btn-primary" type="submit" [disabled]="saving || form.invalid">
              {{ saving ? 'Saving…' : isEditing ? 'Save changes' : 'Add film' }}
            </button>
          </div>
        </form>
      }
    </div>
  `,
})
export class FilmFormPageComponent implements OnInit, CanDeactivateForm {
  private readonly formBuilder = inject(FormBuilder);
  private readonly filmService = inject(FilmService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly genres: Genre[] = [
    'Drama', 'Comedy', 'Thriller', 'Horror', 'Sci-Fi',
    'Action', 'Romance', 'Documentary', 'Animation', 'Crime',
  ];
  readonly maxYear = new Date().getFullYear() + 10;
  readonly form = this.formBuilder.group({
    title: this.formBuilder.nonNullable.control('', [
      Validators.required,
      Validators.pattern(/\S/),
      Validators.maxLength(100),
    ]),
    director: this.formBuilder.nonNullable.control('', [
      Validators.required,
      Validators.pattern(/\S/),
      Validators.maxLength(100),
    ]),
    year: this.formBuilder.nonNullable.control(new Date().getFullYear(), [
      Validators.required,
      Validators.min(1888),
      Validators.max(this.maxYear),
    ]),
    genre: this.formBuilder.nonNullable.control<Genre>('Drama', Validators.required),
    status: this.formBuilder.nonNullable.control<WatchStatus>('watchlist', Validators.required),
    rating: this.formBuilder.control<number | null>(null, [
      Validators.min(1),
      Validators.max(5),
    ]),
    watchedDate: this.formBuilder.nonNullable.control(''),
    dueDate: this.formBuilder.nonNullable.control(''),
    description: this.formBuilder.nonNullable.control('', Validators.maxLength(600)),
    posterColor: this.formBuilder.nonNullable.control('#0f766e'),
    tags: this.formBuilder.nonNullable.control(''),
    runtime: this.formBuilder.nonNullable.control(90, [
      Validators.required,
      Validators.min(1),
      Validators.max(600),
    ]),
  }, { validators: watchedDateRequired });

  id: number | null = null;
  loadingFilm = false;
  saving = false;
  loadError = '';

  get isEditing(): boolean {
    return this.id !== null;
  }

  canDeactivate(): boolean {
    if (this.saving) return false;
    return !this.form.dirty || window.confirm('You have unsaved changes. Leave this page?');
  }

  ngOnInit(): void {
    this.configureStatusFields(this.form.controls.status.value);
    this.form.controls.status.valueChanges.subscribe(status => this.configureStatusFields(status));

    const rawId = this.route.snapshot.paramMap.get('id');
    if (rawId === null) return;

    const id = Number(rawId);
    if (!Number.isInteger(id) || id < 1) {
      this.loadError = 'This film link is invalid.';
      return;
    }

    this.id = id;
    this.loadingFilm = true;
    this.filmService.getById(id)
      .pipe(finalize(() => this.loadingFilm = false))
      .subscribe({
        next: film => this.populateForm(film),
        error: (error: unknown) => {
          this.loadError = 'Could not load this film. Check the API and try again.';
          console.error('Film request failed.', error);
        },
      });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    const film: FilmInput = {
      title: values.title.trim(),
      director: values.director.trim(),
      year: values.year,
      genre: values.genre,
      rating: values.status === 'watched' ? values.rating : null,
      status: values.status,
      watchedDate: values.status === 'watched' ? values.watchedDate : null,
      dueDate: values.status === 'watchlist' ? values.dueDate || null : null,
      description: values.description.trim(),
      posterColor: values.posterColor,
      tags: values.tags.split(',').map(tag => tag.trim()).filter(Boolean),
      runtime: values.runtime,
    };

    this.saving = true;
    const request = this.id === null
      ? this.filmService.addFilm(film)
      : this.filmService.updateFilm(this.id, film);

    request.pipe(finalize(() => this.saving = false)).subscribe({
      next: () => {
        this.form.markAsPristine();
        void this.router.navigate(['/']);
      },
      error: (error: unknown) => console.error('Could not save film.', error),
    });
  }

  private populateForm(film: Film): void {
    this.form.patchValue({
      title: film.title,
      director: film.director,
      year: film.year,
      genre: film.genre,
      status: film.status,
      rating: film.rating,
      watchedDate: film.watchedDate ?? '',
      dueDate: film.dueDate ?? '',
      description: film.description,
      posterColor: film.posterColor,
      tags: film.tags.join(', '),
      runtime: film.runtime,
    });
  }

  private configureStatusFields(status: WatchStatus): void {
    const watched = status === 'watched';
    const ratingControl = this.form.controls.rating;
    const watchedDateControl = this.form.controls.watchedDate;

    if (watched) {
      ratingControl.setValidators([Validators.min(1), Validators.max(5)]);
      watchedDateControl.setValidators(notInFuture);
    } else {
      ratingControl.clearValidators();
      ratingControl.setValue(null, { emitEvent: false });
      watchedDateControl.clearValidators();
      watchedDateControl.setValue('', { emitEvent: false });
    }

    ratingControl.updateValueAndValidity({ emitEvent: false });
    watchedDateControl.updateValueAndValidity({ emitEvent: false });
  }

  today(): string {
    return localDateString(new Date());
  }
}

const watchedDateRequired: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const isWatched = control.get('status')?.value === 'watched';
  const watchedDate = control.get('watchedDate')?.value;
  return isWatched && (typeof watchedDate !== 'string' || !watchedDate.trim())
    ? { watchedDateRequired: true }
    : null;
};

function notInFuture(control: AbstractControl<string>): ValidationErrors | null {
  if (!control.value) return null;
  return control.value > localDateString(new Date()) ? { futureDate: true } : null;
}

function localDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
