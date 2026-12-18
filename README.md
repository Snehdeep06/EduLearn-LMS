# 🎓 EduLearn LMS

EduLearn LMS is a full-stack Learning Management System. Students can sign up,
manage courses, track progress, submit assignments, earn certificates, and plan
a weekly study schedule — all backed by a live database.

## Features

- Secure email/password sign-up and login (real authentication, per-user data)
- Interactive dashboard with live learning stats
- Course management with progress tracking (auto-issues a certificate at 100%)
- Assignment tracking with Pending / Submitted / Overdue statuses
- Downloadable completion certificates
- Weekly study schedule with completion toggles
- Account settings with editable profile
- Fully responsive: desktop sidebar collapses to a mobile drawer

## Tech Stack

- **Frontend:** React 19, Vite, React Router, lucide-react icons
- **Backend:** Supabase (PostgreSQL database, Auth, Row Level Security)
- Data is scoped per account: every user sees only their own rows.

## Project Structure

```text
index.html          # app entry point
src/
  components/       # route guards
  context/          # auth context (session + profile)
  hooks/            # shared per-user data hooks
  lib/              # Supabase client
  pages/            # Dashboard, Courses, Assignments, Certificates, Schedule, Settings
supabase/
  migrations/       # database schema (tables, RLS policies, grants)
```

## Development

The dev server runs automatically in Bolt. For local development outside Bolt:

```bash
npm install
npm run dev
```

Environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are
pre-configured in `.env`.

## Deployment

Publish with Bolt's built-in hosting: click **Publish** in the top-right corner.
The production build is generated from `frontend/` (Vite static output).

## Developer

**Neha Malviya** — B.Tech Computer Science Engineering
