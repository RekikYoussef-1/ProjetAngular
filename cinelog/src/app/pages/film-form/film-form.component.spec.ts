import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { FilmService } from '../../services/film.service';
import { FilmFormPageComponent } from './film-form.component';

describe('FilmFormPageComponent', () => {
  let fixture: ComponentFixture<FilmFormPageComponent>;
  let component: FilmFormPageComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmFormPageComponent],
      providers: [
        provideRouter([]),
        {
          provide: FilmService,
          useValue: {
            addFilm: jasmine.createSpy('addFilm').and.returnValue(of({ id: 1 })),
            updateFilm: jasmine.createSpy('updateFilm').and.returnValue(of({ id: 1 })),
            getById: jasmine.createSpy('getById'),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FilmFormPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('requires a title and director and validates year and runtime ranges', () => {
    expect(component.form.invalid).toBeTrue();

    component.form.controls.title.setValue('A title');
    component.form.controls.director.setValue('A director');
    component.form.controls.year.setValue(1800);
    component.form.controls.runtime.setValue(0);
    expect(component.form.invalid).toBeTrue();

    component.form.controls.year.setValue(new Date().getFullYear());
    component.form.controls.runtime.setValue(120);
    expect(component.form.valid).toBeTrue();
  });

  it('rejects whitespace-only titles and future watched dates', () => {
    component.form.controls.title.setValue('   ');
    component.form.controls.director.setValue('Director');
    component.form.controls.status.setValue('watched');
    component.form.controls.watchedDate.setValue('2999-01-01');

    expect(component.form.controls.title.invalid).toBeTrue();
    expect(component.form.controls.watchedDate.hasError('futureDate')).toBeTrue();
  });

  it('requires a watched date when the film status is watched', () => {
    component.form.controls.status.setValue('watched');

    expect(component.form.hasError('watchedDateRequired')).toBeTrue();

    component.form.controls.watchedDate.setValue(component.today());
    expect(component.form.hasError('watchedDateRequired')).toBeFalse();
  });

  it('asks before leaving a modified form', () => {
    component.form.controls.title.setValue('Changed title');
    component.form.markAsDirty();
    spyOn(window, 'confirm').and.returnValue(false);

    expect(component.canDeactivate()).toBeFalse();
    expect(window.confirm).toHaveBeenCalled();
  });
});
