# Overwatch Tracker

A web app for looking up Overwatch 2 player stats, ranks and hero info. Built with React and Vite on top of the community [OverFast API](https://github.com/TeKrop/overfast-api).

I built it mainly to get comfortable with React — hooks, routing and data fetching — against a real API instead of a toy example.

## Features

- Search players by BattleTag and open their profile
- Competitive ranks, endorsement level and career summary
- Per-hero and per-role stats with charts (Recharts)
- Hero browser with abilities and details
- Map list
- Handles the messy parts of a real API: private profiles, rate limits and 404s

## Tech

- React 19 + React Router
- Vite
- Recharts for the stat charts
- OverFast API as the data source (no API key needed)

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

## Note

Stats come from the OverFast API, which reads public Blizzard career profiles. If a profile is set to private, its data won't show up.
