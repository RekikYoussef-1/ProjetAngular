import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FilmListComponent } from './film-list.component';
import { Film } from '../../models/film.model';
import { FilmService } from '../../services/film.service';
import { Router, provideRouter } from '@angular/router';

describe('FilmListComponent', () => {
  let fixture: ComponentFixture<FilmListComponent>;

  const films: Film[] = [
    {
      id: 1,
      title: 'Blade Runner 2049',
      director: 'Denis Villeneuve',
      year: 2017,
      genre: 'Sci-Fi',
      rating: 5,
      status: 'watched',
      watchedDate: '2024-01-01',
      dueDate: null,
      description: 'A science-fiction film.',
      posterColor: '#1e3a5f',
      tags: ['neo-noir'],
      runtime: 164,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmListComponent],
      providers: [provideRouter([]), {
        provide: FilmService,
        useValue: { deleteFilm: jasmine.createSpy('deleteFilm') },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(FilmListComponent);
    fixture.componentInstance.films = films;
    fixture.detectChanges();
  });

  it('matches a search query after trimming surrounding whitespace', () => {
    const search = fixture.nativeElement.querySelector(
      '[aria-label="Search films"]',
    ) as HTMLInputElement;
    search.value = '  Blade Runner  ';
    search.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Blade Runner 2049');
    expect(fixture.nativeElement.textContent).toContain('1 film');
  });

  it('persists search in query parameters', () => {
    const router = TestBed.inject(Router);
    const navigate = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    const search = fixture.nativeElement.querySelector(
      '[aria-label="Search films"]',
    ) as HTMLInputElement;
    search.value = 'Blade';
    search.dispatchEvent(new Event('input'));

    expect(navigate).toHaveBeenCalledWith(
      [],
      jasmine.objectContaining({
        queryParams: jasmine.objectContaining({ q: 'Blade' }),
        queryParamsHandling: 'merge',
        replaceUrl: true,
      }),
    );
  });
});
