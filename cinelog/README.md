# CineLog

CineLog is a small Angular film diary for tracking watched, planned, and dropped
films. Angular communicates with a local JSON Server REST API; the API stores its
data in `db.json`, so no separate database is required.

## Features

- Dashboard statistics and separate Watched, Watchlist, and Dropped routes
- Film search, genre filtering, and sorting
- Watchlist due-date warnings
- Add, edit, and delete films with a validated reactive form
- Shared HTTP service with API loading and error states
- Shared film data service, reusable components, custom directives, and pipes
- Responsive layout with keyboard-visible focus states

## Development

Install dependencies. Start the API and Angular in separate terminals:

```bash
npm install
npm run api
```

```bash
npm start
```

The app expects JSON Server at `http://localhost:3000`. New, updated, and
deleted films are persisted to `db.json`.

Run the unit tests and production build:

```bash
npm test -- --watch=false
npm run build
```

## Project structure

- `src/app/pages` contains the routed views
- `src/app/components` contains reusable interface components
- `src/app/services` contains the shared film data service
- `src/app/models`, `src/app/directives`, and `src/app/pipes` hold shared types
  and presentation logic
