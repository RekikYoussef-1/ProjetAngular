export type Genre = 'Drama' | 'Comedy' | 'Thriller' | 'Horror' | 'Sci-Fi' | 'Action' | 'Romance' | 'Documentary' | 'Animation' | 'Crime';
export type WatchStatus = 'watched' | 'watchlist' | 'dropped';

export interface Film {
  id: number;
  title: string;
  director: string;
  year: number;
  genre: Genre;
  rating: number | null;    // 1-5 stars, null = not rated
  status: WatchStatus;
  watchedDate: string | null;  // ISO date string, null if not watched
  dueDate: string | null;      // ISO date — deadline to watch (for watchlist items)
  description: string;
  posterColor: string;         // CSS color for placeholder poster gradient
  tags: string[];
  runtime: number;             // minutes
}

export type FilmInput = Omit<Film, 'id'>;

