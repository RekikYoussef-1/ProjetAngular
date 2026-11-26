import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {
  BehaviorSubject,
  MonoTypeOperatorFunction,
  Observable,
  catchError,
  finalize,
  tap,
  throwError,
} from 'rxjs';
import { Film, FilmInput } from '../models/film.model';

@Injectable({ providedIn: 'root' })
export class FilmService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/films';
  private readonly filmsState = new BehaviorSubject<Film[]>([]);
  private readonly loadingState = new BehaviorSubject(false);
  private readonly errorState = new BehaviorSubject<string | null>(null);

  readonly films$ = this.filmsState.asObservable();
  readonly loading$ = this.loadingState.asObservable();
  readonly error$ = this.errorState.asObservable();

  loadFilms(): Observable<Film[]> {
    this.loadingState.next(true);
    this.clearError();

    return this.http.get<Film[]>(this.apiUrl).pipe(
      tap(films => this.filmsState.next(films)),
      this.handleError('Could not load films.'),
      finalize(() => this.loadingState.next(false)),
    );
  }

  getById(id: number): Observable<Film> {
    this.clearError();
    return this.http.get<Film>(`${this.apiUrl}/${id}`).pipe(
      this.handleError('Could not load this film.'),
    );
  }

  addFilm(film: FilmInput): Observable<Film> {
    this.clearError();
    return this.http.post<Film>(this.apiUrl, film).pipe(
      tap(created => this.filmsState.next([...this.filmsState.value, created])),
      this.handleError('Could not add this film.'),
    );
  }

  updateFilm(id: number, film: FilmInput): Observable<Film> {
    this.clearError();
    return this.http.put<Film>(`${this.apiUrl}/${id}`, { ...film, id }).pipe(
      tap(updated => {
        this.filmsState.next(
          this.filmsState.value.map(current => current.id === id ? updated : current),
        );
      }),
      this.handleError('Could not update this film.'),
    );
  }

  deleteFilm(id: number): Observable<void> {
    this.clearError();
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.filmsState.next(this.filmsState.value.filter(film => film.id !== id));
      }),
      this.handleError('Could not delete this film.'),
    );
  }

  getStats(films: Film[] = this.filmsState.value) {
    const watched = films.filter(film => film.status === 'watched');
    const ratings = watched
      .map(film => film.rating)
      .filter((rating): rating is number => rating !== null);
    const average = ratings.length
      ? ratings.reduce((total, rating) => total + rating, 0) / ratings.length
      : 0;
    const totalMinutes = watched.reduce((total, film) => total + film.runtime, 0);

    return {
      totalWatched: watched.length,
      watchlistCount: films.filter(film => film.status === 'watchlist').length,
      droppedCount: films.filter(film => film.status === 'dropped').length,
      avgRating: Math.round(average * 10) / 10,
      totalHours: Math.floor(totalMinutes / 60),
    };
  }

  clearError(): void {
    this.errorState.next(null);
  }

  private handleError<T>(message: string): MonoTypeOperatorFunction<T> {
    return catchError((error: unknown): Observable<never> => {
      const userMessage = error instanceof HttpErrorResponse && error.status === 0
        ? 'Cannot reach the film API. Start it with "npm run api" and try again.'
        : message;
      this.errorState.next(userMessage);
      return throwError(() => error);
    });
  }
}
