import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav aria-label="Main navigation" class="sticky top-0 z-40 border-b border-teal-100 bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-3 py-3 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:py-0">
          <a routerLink="/" class="flex items-center gap-2 group">
            <div class="w-8 h-8 bg-teal-600 rounded-xl flex items-center justify-center
                        shadow-md group-hover:bg-teal-700 transition-colors">
              <span aria-hidden="true" class="text-white text-sm font-black select-none">🎬</span>
            </div>
            <span class="font-extrabold text-teal-800 text-lg tracking-tight">
              Cine<span class="text-orange-500">Log</span>
            </span>
          </a>

          <div class="flex flex-wrap items-center gap-1">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive="bg-teal-50 text-teal-700 font-semibold"
                [routerLinkActiveOptions]="{ exact: link.exact }"
                ariaCurrentWhenActive="page"
                class="px-3 py-2 rounded-lg text-sm text-teal-600 hover:bg-teal-50
                       hover:text-teal-700 transition-colors font-medium"
              >
                <span aria-hidden="true" class="mr-1.5">{{ link.icon }}</span>{{ link.label }}
              </a>
            }
          </div>
        </div>
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  navLinks = [
    { path: '/',          label: 'Dashboard', icon: '📊', exact: true },
    { path: '/watched',   label: 'Watched',   icon: '✓',  exact: false },
    { path: '/watchlist', label: 'Watchlist', icon: '◷',  exact: false },
    { path: '/dropped',   label: 'Dropped',   icon: '✗',  exact: false },
    { path: '/films/new', label: 'Add film',  icon: '+',  exact: true },
  ];
}

