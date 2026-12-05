import { Component, DestroyRef, Input, OnChanges, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FilmCardComponent } from '../film-card/film-card.component';
import { Film, WatchStatus, Genre } from '../../models/film.model';
import { FilmService } from '../../services/film.service';

type SortKey = 'title' | 'year' | 'rating' | 'runtime';

@Component({
  selector: 'app-film-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FilmCardComponent],
  template: `
    <div class="space-y-4">
      <!-- Toolbar -->
      <div class="flex flex-wrap items-center gap-3">
        <!-- Search -->
        <div class="flex-1 min-w-48">
          <input
            class="input"
            type="search"
            placeholder="Search films, directors…"
            [value]="searchQuery"
            (input)="onSearch($event)"
            aria-label="Search films"
          />
        </div>

        <!-- Genre filter -->
        <select
          class="input w-auto"
          [value]="genreFilter"
          (change)="onGenreFilter($event)"
          aria-label="Filter by genre"
        >
          <option value="">All genres</option>
          @for (g of genres; track g) {
            <option [value]="g">{{ g }}</option>
          }
        </select>

        <!-- Sort -->
        <select
          class="input w-auto"
          [value]="sortKey"
          (change)="onSort($event)"
          aria-label="Sort films"
        >
          <option value="title">Sort: Title</option>
          <option value="year">Sort: Year</option>
          <option value="rating">Sort: Rating</option>
          <option value="runtime">Sort: Runtime</option>
        </select>
      </div>

      <!-- Results count -->
      <p class="text-sm text-slate-500">
        {{ filtered.length }} film{{ filtered.length === 1 ? '' : 's' }}
        @if (statusFilter) { · <strong>{{ statusFilter }}</strong> }
        @if (searchQuery) { · matching "<em>{{ searchQuery }}</em>" }
      </p>

      <!-- Grid -->
      @if (filtered.length > 0) {
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          @for (film of filtered; track film.id) {
            <app-film-card [film]="film" (deleteRequested)="removeFilm($event)" />
          }
        </div>
      } @else {
        <div class="card p-12 text-center">
          <p class="text-4xl mb-3">🎬</p>
          <p class="text-slate-600 font-medium">No films found</p>
          <p class="text-sm text-slate-400 mt-1">Try adjusting your search or filters</p>
        </div>
      }
    </div>
  `,
})
export class FilmListComponent implements OnChanges, OnInit {
  private readonly filmService = inject(FilmService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  @Input() films: Film[] = [];
  @Input() statusFilter: WatchStatus | '' = '';

  genres: Genre[] = ['Drama', 'Comedy', 'Thriller', 'Horror', 'Sci-Fi', 'Action', 'Romance', 'Documentary', 'Animation', 'Crime'];

  searchQuery = '';
  genreFilter = '';
  sortKey: SortKey = 'title';

  filtered: Film[] = [];

  ngOnChanges(): void {
    this.applyFilters();
  }

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        this.searchQuery = params.get('q') ?? '';
        this.genreFilter = this.genres.find(genre => genre === params.get('genre')) ?? '';
        const sort = params.get('sort');
        this.sortKey = sort === 'year' || sort === 'rating' || sort === 'runtime'
          ? sort
          : 'title';
        this.applyFilters();
      });
  }

  onSearch(event: Event): void {
    this.searchQuery = (event.target as HTMLInputElement).value;
    this.applyFilters();
    this.updateQueryParams();
  }

  onGenreFilter(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.genreFilter = this.genres.find(genre => genre === value) ?? '';
    this.applyFilters();
    this.updateQueryParams();
  }

  onSort(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'title' || value === 'year' || value === 'rating' || value === 'runtime') {
      this.sortKey = value;
    }
    this.applyFilters();
    this.updateQueryParams();
  }

  removeFilm(film: Film): void {
    if (!window.confirm(`Delete "${film.title}" from your diary?`)) return;

    this.filmService.deleteFilm(film.id).subscribe({
      error: (error: unknown) => console.error('Could not delete film.', error),
    });
  }

  private applyFilters(): void {
    let result = [...this.films];

    if (this.statusFilter) {
      result = result.filter(f => f.status === this.statusFilter);
    }

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.trim().toLowerCase();
      result = result.filter(f =>
        f.title.toLowerCase().includes(q) ||
        f.director.toLowerCase().includes(q) ||
        f.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (this.genreFilter) {
      result = result.filter(f => f.genre === this.genreFilter);
    }

    result.sort((a, b) => {
      switch (this.sortKey) {
        case 'year':    return b.year - a.year;
        case 'rating':  return (b.rating ?? 0) - (a.rating ?? 0);
        case 'runtime': return b.runtime - a.runtime;
        default:        return a.title.localeCompare(b.title);
      }
    });

    this.filtered = result;
  }

  private updateQueryParams(): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: this.searchQuery.trim() || null,
        genre: this.genreFilter || null,
        sort: this.sortKey === 'title' ? null : this.sortKey,
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}

