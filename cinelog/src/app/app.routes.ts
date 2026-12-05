import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { unsavedChangesGuard } from './core/guards/unsaved-changes.guard';

export const routes: Routes = [
  { path: '', component: DashboardComponent, title: 'CineLog — Dashboard' },
  {
    path: 'watched',
    loadComponent: () => import('./pages/watched/watched.component').then(module => module.WatchedPageComponent),
    title: 'CineLog — Watched',
  },
  {
    path: 'watchlist',
    loadComponent: () => import('./pages/watchlist/watchlist.component').then(module => module.WatchlistPageComponent),
    title: 'CineLog — Watchlist',
  },
  {
    path: 'dropped',
    loadComponent: () => import('./pages/dropped/dropped.component').then(module => module.DroppedPageComponent),
    title: 'CineLog — Dropped',
  },
  {
    path: 'films/new',
    loadComponent: () => import('./pages/film-form/film-form.component').then(module => module.FilmFormPageComponent),
    canDeactivate: [unsavedChangesGuard],
    title: 'CineLog — Add film',
  },
  {
    path: 'films/template-form',
    loadComponent: () => import('./pages/template-film-form/template-film-form.component')
      .then(module => module.TemplateFilmFormPageComponent),
    canDeactivate: [unsavedChangesGuard],
    title: 'CineLog — Template-driven form demo',
  },
  {
    path: 'films/:id/edit',
    loadComponent: () => import('./pages/film-form/film-form.component').then(module => module.FilmFormPageComponent),
    canDeactivate: [unsavedChangesGuard],
    title: 'CineLog — Edit film',
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then(module => module.NotFoundPageComponent),
    title: 'CineLog — Page not found',
  },
];
