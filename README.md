# Job Tracker (React + Vite + TypeScript + Tailwind CSS v4)

A simple job application tracker built with React and Vite. Add jobs, search/filter by status, edit entries, delete entries, and persist everything in `localStorage`.

## Features

- Create job entries (company, title, status, link, notes)
- Search across company/title/notes
- Filter by status (Wishlist, Applied, Interview, Offer, Rejected)
- Edit and delete jobs
- Persistent storage using `localStorage`
- Responsive UI with Tailwind CSS v4

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install

```bash
npm install

Run locally
npm run dev


Vite will print a local URL (usually http://localhost:5173).

Build for production
npm run build

Preview production build
npm run preview

Tailwind (v4) Setup Notes

This project uses Tailwind CSS v4 via the Vite plugin.

vite.config.* includes:
@tailwindcss/vite
src/index.css includes:
@import "tailwindcss";
Data Storage

Jobs are saved in the browser using localStorage under the key:

jobs

Clearing your browser storage will remove saved jobs.

Project Structure (high-level)
src/App.tsx — app layout, state, filtering
src/types.ts — TypeScript types
src/hooks/useLocalStorage.ts — localStorage hook
src/components/* — UI components (form, filters, list, card)
Roadmap / Ideas
Kanban board view (drag & drop by status)
CSV import/export
Auth + cloud sync (e.g., Supabase/Firebase)
Stats dashboard (applications/week, conversion rates)
Tags, reminders, follow-up dates
License

MIT (or replace with your preferred license)


If you tell me your **repo name** and whether you want screenshots/roadmap/hosting instructions (GitHub Pages/Vercel/Netlify), I can tailor the README to match exactly.
```
