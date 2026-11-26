import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FilmService } from './services/film.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private readonly filmService = inject(FilmService);
  readonly loading$ = this.filmService.loading$;
  readonly error$ = this.filmService.error$;

  ngOnInit(): void {
    this.loadFilms();
  }

  loadFilms(): void {
    this.filmService.loadFilms().subscribe({
      error: (error: unknown) => console.error('Film request failed.', error),
    });
  }
}
