# HabitFlow

**A calm, personal workspace for building habits and organizing everyday progress.**

HabitFlow brings habit check-ins, task planning, goals, study records, personal measurements, a combined calendar, and progress reports into one account. It is a full-stack JavaScript application with a React workspace and an Express API backed by MongoDB.

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47a248?logo=mongodb&logoColor=white)

> **Repository:** [HabitTracker](.) · The checked-out repository does not expose a canonical GitHub owner/repository URL, so no guessed remote link is included.

## About HabitFlow

HabitFlow is designed for people who want a single place to follow routines and make day-to-day plans visible. It keeps repeatable habits distinct from one-off tasks, connects goals to milestones and planner items, records learning sessions and custom measurements, and summarizes activity in a calendar and analytics view.

The app is useful for personal routines, study plans, health and wellness logs, and general life organization. Each account's records are scoped to that signed-in user in the backend. HabitFlow is an individual workspace; shared teams and collaboration are not implemented.

## Features

The authenticated workspace provides nine main sections. These features use the backend API and MongoDB unless called out as a local preference.

### 1. Overview

The dashboard welcomes the signed-in user, summarizes active habits, completed tasks, study sessions and goals, and shows today's tasks and task/goal progress. Quick links lead into the main record-creation sections. Its summary values are derived from the user's stored records.

### 2. Habits

Create, edit and delete habits with a category, optional description, date range, and daily, weekday, weekend or custom-weekday schedule. A month grid shows each habit's day-by-day status; the page also calculates completion percentages and streaks. The API allows changing today's status and creates missed records for eligible habits from the previous day. Historical logs are immutable through the API. The interface still renders past/future calendar cells, but historical status editing is not supported.

### 3. Daily Planner

Create and manage tasks with a date, optional times, priority, category, status, description, recurrence value, reminder flag and optional linked goal. Search and filter by Today, Upcoming, Overdue, Completed or All, and switch between list and timeline presentations. Recurrence and reminder are saved as task fields; recurring-task generation and notification delivery are not implemented.

### 4. Goals

Create and update goals with a category, priority, start and target dates, target value/unit, status, and progress percentage. Add, complete and remove milestones for a goal. Goal deadlines appear in Calendar, and goal counts/progress appear in Overview and Analytics.

### 5. Study & Skills

Maintain subject or skill records and log study sessions with subject, date, duration, times, topic, notes and related learning details. The page summarizes total, today's and current week's study time and keeps a browsable session history. Subject and session records can be updated and removed.

### 6. Custom Trackers

Define personal measurements with a type (whole number, decimal, text, rating or yes/no), optional unit, target, date range, frequency, category and description. Log dated entries, edit recent history and see entry counts and numeric averages. Frequency and target are descriptive tracking settings; automatic reminders or target alerts are not implemented.

### 7. Calendar

Browse a month and select a day to see events, planner tasks, goal deadlines, study sessions and recorded habit logs together. Add, edit and remove personal events. Entries remain owned and edited in their original sections; the calendar is a combined view, not a separate synchronized calendar service.

### 8. Analytics

Review habit and task completion, study time, goal and milestone counts, task priority distribution, and tracker activity over Today, This week, This month, Last month, This year or All time. Export the current report summary as CSV. Analytics are calculated in the browser from the signed-in user's records, not from a separate reporting database.

### 9. Settings

Update profile name, change password, and choose light or dark appearance. The theme preference is stored in browser `localStorage`; profile and password changes are stored through the backend. The user schema also supports a notification preference, but a notification settings control/delivery feature is not currently exposed. Password reset is not configured: `/forgot-password` explains the limitation, and the API returns `501` until secure email delivery and reset-token handling are built.

## Application Screenshots

The repository has no captured application screenshots. It includes brand logos and a hero illustration, but those are not screenshots, so they are not presented as such. Capture real screens from a running instance and add them under `docs/screenshots/` to populate this gallery:

| Screen | Suggested file |
| --- | --- |
| Landing page | `docs/screenshots/landing.png` |
| Login | `docs/screenshots/login.png` |
| Signup | `docs/screenshots/signup.png` |
| Overview dashboard | `docs/screenshots/overview.png` |
| Habits | `docs/screenshots/habits.png` |
| Daily Planner | `docs/screenshots/planner.png` |
| Goals | `docs/screenshots/goals.png` |
| Study & Skills | `docs/screenshots/study.png` |
| Custom Trackers | `docs/screenshots/trackers.png` |
| Calendar | `docs/screenshots/calendar.png` |
| Analytics | `docs/screenshots/analytics.png` |
| Settings | `docs/screenshots/settings.png` |

Once captured, replace each filename in the table with an embedded image, for example `![Overview dashboard](docs/screenshots/overview.png)`. Do not add real user data, credentials, or tokens to screenshots.

## Technology Stack

| Area | Technology | Purpose |
| --- | --- | --- |
| Frontend | React 19, React Router 7 | Component-based interface and client-side page routing |
| Frontend tooling | Vite 8, `@vitejs/plugin-react` | Local development server and production build |
| Backend | Node.js (20.19+), Express 5 | JavaScript API server and HTTP routing |
| Database | MongoDB via Mongoose 9 | Document persistence, schemas, validation and indexes |
| Authentication | `jsonwebtoken`, `bcryptjs`, HttpOnly cookie | Password hashing and signed sessions |
| Styling and UI | CSS custom properties and page/component CSS; Lucide React | Responsive layouts, light/dark tokens and icons |
| Data and charts | Axios, date-fns, Recharts | API requests, date utilities and analytics charts |
| Testing | Node.js built-in test runner | Backend schema and runtime-configuration tests |
| Deployment configuration | Render Blueprint, Vercel rewrite config | Backend service settings and frontend SPA route fallback |

The frontend and backend each use **NPM** and have their own `package.json` and `package-lock.json`. There is no root package manifest or Yarn lockfile in this repository.

## Architecture

```mermaid
flowchart LR
  Browser[Browser: React workspace]
  Router[React Router pages]
  Client[Axios API client<br/>credentials included]
  Proxy[Vite /api proxy<br/>development only]
  API[Express API<br/>/api]
  Auth[Auth middleware<br/>JWT cookie or Bearer token]
  Routes[Auth, health and resource routes]
  Models[Mongoose models<br/>User and user-owned records]
  DB[(MongoDB)]

  Browser --> Router --> Client
  Client -->|local| Proxy --> API
  Client -->|deployed HTTPS origin| API
  API --> Auth --> Routes --> Models --> DB
  Routes -->|JSON responses| Client
  API -->|JWT JSON response and HttpOnly cookie| Browser
```

### Frontend and API flow

The browser loads the Vite-built React single-page app. React Router maps `/`, `/login`, `/register`, and the authenticated workspace routes. The Axios client sends JSON requests to `/api`, includes credentials for the HttpOnly cookie session, and attaches a stored JWT as `Authorization: Bearer <token>` when available. In local development Vite proxies `/api` to `http://127.0.0.1:5000` by default; production uses `VITE_API_BASE_URL` as the backend origin and appends `/api` in the client.

### Authentication flow

Registration validates the name, email and an eight-character minimum password, hashes the password with bcryptjs, and creates a MongoDB user. Login verifies the password hash. Both return the signed JWT alongside user identity and set it in an HttpOnly `habitflow` cookie (7 days, or 30 days when “Remember me” is selected). The frontend stores the returned JWT in local storage so cross-origin API requests can authenticate even when browsers block third-party cookies; it also sends credentials for cookie compatibility. Auth middleware prefers a Bearer token over the cookie, verifies it with `JWT_SECRET`, and loads the associated user. Invalid Bearer sessions are cleared and redirected to login. Logout expires the cookie and clears the frontend token. Production runtime checks require a stable JWT secret, secure production cookie settings and valid HTTPS frontend origins.

### Database and data flow

Mongoose connects before the API starts listening. The `User` model stores identity, a hidden password hash, preferences and timezone. Habit, task, goal, milestone, study, subject, tracker, tracker-entry, event and habit-log documents are defined from the resource schemas in `backend/routes/resourceRoutes.js`; each includes an indexed user reference and timestamps. API queries scope reads and mutations to the authenticated user's ID. Mongoose creates the declared indexes; there are no migration scripts in the repository.

## Project Structure

```text
.
├── README.md
├── render.yaml
├── backend/
│   ├── config/                 # Environment validation, MongoDB and CORS setup
│   ├── controllers/            # Health endpoint controller
│   ├── middleware/             # Authentication and error handling
│   ├── models/                 # User and general record models
│   ├── routes/                  # Health, auth and resource API routes
│   ├── tests/                  # Node test-runner model/config tests
│   ├── utils/                  # API response helpers
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
└── frontend/
    ├── public/                 # Favicon and SVG icon assets
    ├── src/
    │   ├── assets/             # Logos and landing illustration
    │   ├── components/         # Shared and landing-page UI components
    │   ├── context/            # User and theme context
    │   ├── data/               # Habit emoji data
    │   ├── hooks/              # App and API-health hooks
    │   ├── layouts/            # Landing and authenticated workspace layouts
    │   ├── pages/              # Landing, auth and eight workspace sections
    │   ├── services/           # API client, health and record helpers
    │   ├── styles/             # Page styles and design tokens
    │   └── utils/              # Date and scrolling utilities
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vercel.json
    └── vite.config.js
```

`/design-system` is a component showcase route; the primary user-facing sections live in the workspace routes. `backend/routes/resourceRoutes.js` currently defines reusable schemas and CRUD handlers for user-owned collections rather than separate files for every resource model.

## Installation and Local Setup

### Prerequisites

- Node.js **20.19+** (or 22.12+), as required by the project manifests.
- NPM (included with Node.js).
- A reachable MongoDB instance with the existing `HabitTracker` database. HabitFlow does not create or provision a database for you.

### 1. Clone and enter the repository

```bash
git clone <your-repository-url>
cd HabitTracker
```

Replace `<your-repository-url>` with the GitHub repository URL you use.

### 2. Install backend dependencies and configure the backend

```bash
cd backend
npm ci
```

Copy `backend/.env.example` to `backend/.env`, then replace the placeholder values with your own settings. In PowerShell, run `Copy-Item .env.example .env`; in macOS/Linux, run `cp .env.example .env`.

Set `MONGODB_URI` to your MongoDB connection URI, including the existing database path `HabitTracker`. For local MongoDB, an example URI is `mongodb://127.0.0.1:27017/HabitTracker`; for Atlas, use the connection URI from your cluster and make sure its database path is `HabitTracker`. Set a unique `JWT_SECRET` with at least 32 characters. Ensure the database is running and reachable before starting the API.

Start the backend in development mode:

```bash
npm run dev
```

The API listens on port `5000` by default, or the port set in `PORT`. It validates configuration, connects to MongoDB, and only then begins listening. Check `http://localhost:5000/api/health` for database/API readiness.

### 3. Install and start the frontend

Open another terminal at the repository root:

```bash
cd frontend
npm ci
```

Copy `frontend/.env.example` to `frontend/.env` if you want to configure local API proxy values. The default Vite proxy sends `/api` to `http://127.0.0.1:5000`.

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Register an account to enter the workspace. No database migration command is required; Mongoose manages the declared indexes at runtime. There is no demo account or seed-data script.

### Useful commands

Run commands from the relevant package directory:

| Directory | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm start` | Start API with Node |
| `backend` | `npm run dev` | Start API with nodemon |
| `backend` | `npm test` | Run backend Node tests |
| `frontend` | `npm run dev` | Start Vite development server |
| `frontend` | `npm run build` | Build production frontend (requires `VITE_API_BASE_URL`) |
| `frontend` | `npm run preview` | Preview the generated Vite build |
| `frontend` | `npm run lint` | Run Oxlint |

## Environment Variables

Copy the example files into local `.env` files; `.env` is ignored by Git. Examples below are placeholders, not usable credentials. Never commit a real MongoDB URI, password, JWT secret or token. Vite exposes `VITE_*` values to browser code, so only put public configuration there.

### Backend (`backend/.env`)

| Variable | Required | Purpose | Example |
| --- | --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string; must begin with `mongodb://` or `mongodb+srv://` and select the existing `HabitTracker` database in its path. Production cannot use localhost. | `mongodb://127.0.0.1:27017/HabitTracker` |
| `JWT_SECRET` | Yes | Signs session JWTs; at least 32 characters and unique in production. | `replace-with-a-unique-32-plus-character-secret` |
| `NODE_ENV` | No (defaults to development) | Runtime mode: `development`, `test` or `production`. | `development` |
| `PORT` | No (defaults to `5000`) | HTTP listen port; hosting platforms can provide this. | `5000` |
| `CLIENT_URL` | No locally (defaults to `http://localhost:5173`); required in production | Allowed frontend origin(s), comma-separated. Production origins must use HTTPS. | `http://localhost:5173` |
| `COOKIE_SAME_SITE` | No (defaults to `Lax`) | Cookie same-site behavior: `Lax`, `Strict` or `None`. The Render Blueprint sets `None`. | `Lax` |
| `COOKIE_SECURE` | No | Explicitly requests Secure cookies; production sets them secure regardless. `SameSite=None` in production cannot be combined with `false`. | `true` |
| `COOKIE_DOMAIN` | No | Optional cookie domain attribute, for sharing across subdomains where appropriate. | `.example.com` |

### Frontend (`frontend/.env`)

| Variable | Required | Purpose | Example |
| --- | --- | --- | --- |
| `VITE_API_BASE_URL` | No for local proxy; required for build | Backend origin only, with no `/api` path. Production builds require HTTPS and reject localhost. | `https://your-api.example.com` |
| `HABITFLOW_API_PROXY_TARGET` | No | Local Vite proxy target; defaults to `http://127.0.0.1:5000`. | `http://127.0.0.1:5000` |

## API Reference

All API routes are prefixed with `/api`. The API uses JSON request/response bodies; protected routes require the `habitflow` cookie (sent automatically by the configured frontend client) or a Bearer JWT.

### Health and authentication

| Method | Path | Access | Behavior |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Reports API and MongoDB readiness; returns `503` when the database is not connected. |
| `POST` | `/api/auth/register` | Public | Creates a user and starts a session. |
| `POST` | `/api/auth/login` | Public | Verifies credentials and starts a session. |
| `POST` | `/api/auth/logout` | Public | Clears the session cookie. |
| `GET` | `/api/auth/me` | Authenticated | Returns the current user's profile. |
| `PATCH` | `/api/auth/me` | Authenticated | Updates name, theme/notification preferences and timezone. |
| `PATCH` | `/api/auth/password` | Authenticated | Changes password after checking the current password. |
| `POST` | `/api/auth/forgot-password` | Public, unimplemented | Returns `501` until email delivery and secure reset tokens are configured. |

### User-owned resources

For each collection below, `GET` and `POST` use `/api/<collection>`, and `PATCH` and `DELETE` use `/api/<collection>/:id`, except where noted. These endpoints are authenticated and scoped to the current user.

| Collection | Methods | Notes |
| --- | --- | --- |
| `habits` | `GET`, `POST`, `PATCH`, `DELETE` | Habit definitions. |
| `habit-logs` | `GET` | Historical logs are immutable through generic CRUD. |
| `habits/finalize-yesterday` | `POST` | Adds missed entries for eligible habits from yesterday. |
| `habits/:habitId/today` | `PUT` | Changes today's scheduled status only. |
| `tasks` | `GET`, `POST`, `PATCH`, `DELETE` | Planner tasks. |
| `goals`, `milestones` | `GET`, `POST`, `PATCH`, `DELETE` | Goals and their milestone records. |
| `study-sessions`, `subjects` | `GET`, `POST`, `PATCH`, `DELETE` | Learning areas and study logs. |
| `custom-trackers`, `custom-tracker-entries` | `GET`, `POST`, `PATCH`, `DELETE` | Tracker definitions and dated values. |
| `events` | `GET`, `POST`, `PATCH`, `DELETE` | Personal calendar events. |

## Testing and Checks

Backend tests use Node's built-in test runner and validate user/resource schemas and production runtime configuration:

```bash
cd backend
npm test
```

Frontend scripts include a production build and Oxlint. `npm run build` requires `VITE_API_BASE_URL`; no automated end-to-end suite or database migration suite is included. Run the health endpoint against a configured database to check live API/database connectivity.

## Deployment

Deployment files in this repository configure a Render backend and Vercel single-page-app rewrite. They do not contain database credentials or prove that a particular account/project has been deployed.

### Render API

The root `render.yaml` defines a Node web service with `backend` as its root directory, `npm ci --omit=dev` as its build command, `npm start` as its start command, and `/api/health` as its health check. Configure these Render environment variables:

- `MONGODB_URI`: your MongoDB connection string with the existing `HabitTracker` database in its path. For MongoDB Atlas, configure its network access to permit connections from the deployed service.
- `JWT_SECRET`: a unique production secret of at least 32 characters.
- `CLIENT_URL`: the exact HTTPS origin hosting the frontend.
- `NODE_ENV=production` and `COOKIE_SAME_SITE=None` are set by the Blueprint.

The backend validates its production configuration and waits for a successful MongoDB connection before listening.

### Vercel frontend

`frontend/vercel.json` rewrites application paths to `index.html` for client-side routing. Configure the Vercel project root as `frontend`, use `npm run build`, and publish Vite's `dist` output. Set `VITE_API_BASE_URL` to the HTTPS backend origin, without `/api`. Keep backend secrets in Render, never in Vercel frontend variables.

## Current Limitations

- Email password reset is a placeholder and returns `501`.
- Task recurrence and reminder values are persisted but do not trigger recurring task creation or notifications.
- Tracker frequency/target values are descriptive; there are no scheduled alerts.
- Habit history cannot be edited or deleted through the API; only today's status is writable.
- There are no migration or seed scripts, automated end-to-end tests, or captured app screenshots in the repository.
- The app is user-scoped but does not implement shared workspaces or multi-user collaboration.

## License

The backend manifest currently lists the `ISC` license. No root-level `LICENSE` file is present; add one if you want the repository's licensing terms to be explicit to GitHub users.
