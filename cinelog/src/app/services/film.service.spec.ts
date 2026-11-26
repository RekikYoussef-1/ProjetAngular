import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { Film, FilmInput } from '../models/film.model';
import { FilmService } from './film.service';

describe('FilmService', () => {
  let service: FilmService;
  let http: HttpTestingController;

  const film: Film = {
    id: 1,
    title: 'Blade Runner 2049',
    director: 'Denis Villeneuve',
    year: 2017,
    genre: 'Sci-Fi',
    rating: 5,
    status: 'watched',
    watchedDate: '2026-11-16',
    dueDate: null,
    description: 'A science-fiction film.',
    posterColor: '#1e3a5f',
    tags: ['neo-noir'],
    runtime: 164,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        FilmService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(FilmService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads films and exposes them to shared subscribers', () => {
    let currentFilms: Film[] = [];
    service.films$.subscribe(films => currentFilms = films);

    service.loadFilms().subscribe();
    const request = http.expectOne('http://localhost:3000/films');
    expect(request.request.method).toBe('GET');
    request.flush([film]);

    expect(currentFilms).toEqual([film]);
  });

  it('creates, updates, and deletes films through the REST API', () => {
    const input: FilmInput = { ...film, title: 'New title' };
    let currentFilms: Film[] = [];
    service.films$.subscribe(films => currentFilms = films);

    service.addFilm(input).subscribe();
    const createRequest = http.expectOne('http://localhost:3000/films');
    expect(createRequest.request.method).toBe('POST');
    createRequest.flush({ ...input, id: 2 });
    expect(currentFilms.map(item => item.id)).toEqual([2]);

    service.updateFilm(2, { ...input, title: 'Updated title' }).subscribe();
    const updateRequest = http.expectOne('http://localhost:3000/films/2');
    expect(updateRequest.request.method).toBe('PUT');
    updateRequest.flush({ ...input, id: 2, title: 'Updated title' });
    expect(currentFilms[0].title).toBe('Updated title');

    service.deleteFilm(2).subscribe();
    const deleteRequest = http.expectOne('http://localhost:3000/films/2');
    expect(deleteRequest.request.method).toBe('DELETE');
    deleteRequest.flush(null);
    expect(currentFilms).toEqual([]);
  });

  it('exposes an actionable message when the API cannot be reached', () => {
    let message: string | null = null;
    service.error$.subscribe(error => message = error);

    service.loadFilms().subscribe({ error: () => undefined });
    http.expectOne('http://localhost:3000/films').error(new ProgressEvent('error'));

    expect(message).toContain('npm run api');
  });

  it('calculates empty and populated statistics correctly', () => {
    expect(service.getStats([]).avgRating).toBe(0);
    expect(service.getStats([film]).totalHours).toBe(2);
    expect(service.getStats([film]).avgRating).toBe(5);
  });
});
