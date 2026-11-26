import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { WatchedPageComponent } from './pages/watched/watched.component';
import { WatchlistPageComponent } from './pages/watchlist/watchlist.component';
import { DroppedPageComponent } from './pages/dropped/dropped.component';

export const routes: Routes = [
  { path: '',          component: DashboardComponent,    title: 'CineLog — Dashboard' },
  { path: 'watched',   component: WatchedPageComponent,  title: 'CineLog — Watched' },
  { path: 'watchlist', component: WatchlistPageComponent,title: 'CineLog — Watchlist' },
  { path: 'dropped',   component: DroppedPageComponent,  title: 'CineLog — Dropped' },
  { path: '**',        redirectTo: '' },
];
