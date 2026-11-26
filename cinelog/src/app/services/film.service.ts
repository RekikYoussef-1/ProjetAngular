import { Injectable } from '@angular/core';
import { Film } from '../models/film.model';

const TODAY = new Date();

function daysAgo(n: number): string {
  const d = new Date(TODAY);
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

function daysFromNow(n: number): string {
  const d = new Date(TODAY);
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
}

@Injectable({ providedIn: 'root' })
export class FilmService {
  private films: Film[] = [
    // ───── WATCHED ─────
    {
      id: 1,
      title: 'Blade Runner 2049',
      director: 'Denis Villeneuve',
      year: 2017,
      genre: 'Sci-Fi',
      rating: 5,
      status: 'watched',
      watchedDate: daysAgo(10),
      dueDate: null,
      description: 'A young blade runner discovers a long-buried secret that leads him to track down former blade runner Rick Deckard. A slow-burn neo-noir masterpiece with astonishing visuals and a soulful meditation on what it means to be human.',
      posterColor: '#1e3a5f',
      tags: ['neo-noir', 'dystopian', 'visually-stunning'],
      runtime: 164,
    },
    {
      id: 2,
      title: 'Parasite',
      director: 'Bong Joon-ho',
      year: 2019,
      genre: 'Thriller',
      rating: 5,
      status: 'watched',
      watchedDate: daysAgo(30),
      dueDate: null,
      description: 'All unemployed, Ki-taek and his family take a peculiar interest in the wealthy Park family. A darkly comic, brilliantly constructed thriller about class warfare and the gaps between social strata.',
      posterColor: '#1a1a2e',
      tags: ['social-commentary', 'dark-comedy', 'palme-dor'],
      runtime: 132,
    },
    {
      id: 3,
      title: 'Oppenheimer',
      director: 'Christopher Nolan',
      year: 2023,
      genre: 'Drama',
      rating: 4,
      status: 'watched',
      watchedDate: daysAgo(60),
      dueDate: null,
      description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb. Nolan\'s most ambitious film — a Promethean tragedy about the burden of creation and the weight of history.',
      posterColor: '#2d1b00',
      tags: ['historical', 'biography', 'epic'],
      runtime: 180,
    },
    {
      id: 4,
      title: 'Everything Everywhere All at Once',
      director: 'The Daniels',
      year: 2022,
      genre: 'Sci-Fi',
      rating: 5,
      status: 'watched',
      watchedDate: daysAgo(45),
      dueDate: null,
      description: 'An aging Chinese immigrant is swept up in an insane adventure where she alone can save the world by exploring other universes connecting with the lives she could have led. Genre-defying chaos that becomes a profound love story.',
      posterColor: '#3d1a6e',
      tags: ['multiverse', 'family', 'absurd'],
      runtime: 139,
    },
    {
      id: 5,
      title: 'Past Lives',
      director: 'Celine Song',
      year: 2023,
      genre: 'Romance',
      rating: 4,
      status: 'watched',
      watchedDate: daysAgo(15),
      dueDate: null,
      description: 'Two childhood sweethearts separated for two decades reconnect in New York City. A quiet, devastating film about the lives we choose and the ones we leave behind. The most romantic film of the decade.',
      posterColor: '#1c3444',
      tags: ['love', 'immigration', 'quiet'],
      runtime: 105,
    },
    {
      id: 6,
      title: 'The Zone of Interest',
      director: 'Jonathan Glazer',
      year: 2023,
      genre: 'Drama',
      rating: 5,
      status: 'watched',
      watchedDate: daysAgo(20),
      dueDate: null,
      description: 'The commandant of Auschwitz and his wife try to build a dream life for their family in a house next to the camp. Glazer\'s formally radical film works through what it refuses to show — a profound act of cinema.',
      posterColor: '#2a3a2a',
      tags: ['holocaust', 'formal', 'harrowing'],
      runtime: 105,
    },
    // ───── WATCHLIST ─────
    {
      id: 7,
      title: 'Dune: Part Two',
      director: 'Denis Villeneuve',
      year: 2024,
      genre: 'Sci-Fi',
      rating: null,
      status: 'watchlist',
      watchedDate: null,
      dueDate: daysFromNow(5),
      description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. The epic continuation of the most ambitious sci-fi saga of the decade.',
      posterColor: '#3d2b00',
      tags: ['epic', 'sci-fi', 'sequel'],
      runtime: 166,
    },
    {
      id: 8,
      title: 'Saltburn',
      director: 'Emerald Fennell',
      year: 2023,
      genre: 'Thriller',
      rating: null,
      status: 'watchlist',
      watchedDate: null,
      dueDate: daysAgo(3),  // ← OVERDUE (past due, not watched) → will be flagged
      description: 'A student at Oxford University finds himself drawn into the world of a charming and aristocratic classmate, who invites him to his eccentric family\'s sprawling estate for a summer that he will never forget. Seductive, shocking, provocative.',
      posterColor: '#1a0a0a',
      tags: ['obsession', 'class', 'dark-twist'],
      runtime: 131,
    },
    {
      id: 9,
      title: 'Conclave',
      director: 'Edward Berger',
      year: 2024,
      genre: 'Thriller',
      rating: null,
      status: 'watchlist',
      watchedDate: null,
      dueDate: daysFromNow(14),
      description: 'After the sudden death of the Pope, Cardinal Lawrence is tasked with running the secret conclave to elect a new Pope. A taut, elegant thriller set in the hidden chambers of the Vatican.',
      posterColor: '#1a1030',
      tags: ['vatican', 'mystery', 'political'],
      runtime: 120,
    },
    {
      id: 10,
      title: 'Anora',
      director: 'Sean Baker',
      year: 2024,
      genre: 'Comedy',
      rating: null,
      status: 'watchlist',
      watchedDate: null,
      dueDate: daysFromNow(7),
      description: 'A young sex worker from Brooklyn gets her Cinderella story when she impulsively marries the son of an oligarch. Baker\'s Palme d\'Or winner is raucous, compassionate, and achingly real.',
      posterColor: '#3b1a0a',
      tags: ['palme-dor', 'comedy', 'love'],
      runtime: 139,
    },
    // ───── DROPPED ─────
    {
      id: 11,
      title: 'Amsterdam',
      director: 'David O. Russell',
      year: 2022,
      genre: 'Comedy',
      rating: 2,
      status: 'dropped',
      watchedDate: daysAgo(90),
      dueDate: null,
      description: 'Three friends witness a murder, become suspects themselves, and uncover one of the most outrageous plots in American history. Despite a stellar cast, the film meanders endlessly and never finds its tone.',
      posterColor: '#2a1a0a',
      tags: ['disappointing', 'historical'],
      runtime: 134,
    },
    {
      id: 12,
      title: 'Babylon',
      director: 'Damien Chazelle',
      year: 2022,
      genre: 'Drama',
      rating: 3,
      status: 'dropped',
      watchedDate: daysAgo(120),
      dueDate: null,
      description: 'A tale of outsized ambition and outrageous excess, tracing the rise and fall of multiple characters during an era of unbridled decadence and depravity in early Hollywood. Technically impressive but exhausting in its excess.',
      posterColor: '#1a0a2a',
      tags: ['hollywood', 'excess', 'jazz'],
      runtime: 189,
    },
  ];

  getAll(): Film[] {
    return this.films;
  }

  getById(id: number): Film | undefined {
    return this.films.find(f => f.id === id);
  }

  getWatched(): Film[] {
    return this.films.filter(f => f.status === 'watched');
  }

  getWatchlist(): Film[] {
    return this.films.filter(f => f.status === 'watchlist');
  }

  getDropped(): Film[] {
    return this.films.filter(f => f.status === 'dropped');
  }

  getStats() {
    const watched = this.getWatched();
    const avgRating = watched.filter(f => f.rating !== null).reduce((acc, f) => acc + (f.rating ?? 0), 0) / (watched.filter(f => f.rating !== null).length || 1);
    const totalMinutes = watched.reduce((acc, f) => acc + f.runtime, 0);
    return {
      totalWatched: watched.length,
      watchlistCount: this.getWatchlist().length,
      droppedCount: this.getDropped().length,
      avgRating: Math.round(avgRating * 10) / 10,
      totalHours: Math.floor(totalMinutes / 60),
    };
  }
}

