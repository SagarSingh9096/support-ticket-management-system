# Deskflow — Support Ticket Management System

Deskflow is a small full-stack support ticket system created for the Full Stack Developer practical assignment. It gives regular users a simple place to raise and track requests, while administrators can review all requests and move them through a clear workflow.

## Technology choices

The backend uses **Python, Django, Django REST Framework, SQLite, JWT authentication, and RapidFuzz**. The frontend uses **React, Vite, React Router, and plain CSS**. SQLite is used because it is persistent, portable, and easy for a reviewer to set up locally.

The project is intentionally split into a readable `backend` and `frontend` directory. API requests start in `frontend/src/api.js`, pass through Django REST Framework views and serializers, and are stored in the SQLite database.

## Features

Regular users can register, log in, create tickets, see their own tickets, open a ticket for details, and edit or delete their own tickets while they are still Open. New registrations are always regular users.

Administrators have a separate dashboard with ticket counts, typo-tolerant title/description search, status and priority filters, and a status selector for moving tickets between Open, In Progress, and Resolved. Search requests are debounced so the server is not called for every keystroke.

The backend validates input, hashes passwords using Django’s password system, returns only owner tickets to regular users, and blocks administrator endpoints for regular users. The interface includes loading, empty, validation, success, error, and responsive mobile states.

## Demo credentials

After running the seed command, use one of these accounts:

| Account | Username | Password | Role |
| --- | --- | --- | --- |
| Requester | `demo` | `User123!` | Regular user |
| Administrator | `admin` | `Admin123!` | Administrator |

These are demonstration credentials only. Do not use them in a production deployment.

## Local setup

### 1. Create and activate a Python environment

```bash
python3 -m venv .venv
source .venv/bin/activate
```

On Windows PowerShell, use `.venv\\Scripts\\Activate.ps1` instead.

### 2. Install backend dependencies

```bash
pip install -r backend/requirements.txt
```

### 3. Prepare the database

```bash
python backend/manage.py makemigrations
python backend/manage.py migrate
python backend/manage.py seed_data
```

The seed command creates the demo administrator, demo requester, and sample tickets. It is safe to run again.

### 4. Install frontend dependencies

```bash
npm --prefix frontend install
```

### 5. Start the backend

From the project root:

```bash
python backend/manage.py runserver 0.0.0.0:8000
```

### 6. Start the frontend in a second terminal

```bash
npm --prefix frontend run dev
```

Open `http://localhost:3000` in your browser. Vite proxies `/api` calls to Django at port 8000.

## Useful commands

```bash
# Backend tests
python backend/manage.py test

# Backend health checks
python backend/manage.py check

# Frontend production build
npm --prefix frontend run build
```

## Database and API notes

The database schema is in `backend/tickets/models.py`, and the migration is committed in `backend/tickets/migrations/0001_initial.py`. The main API routes are:

- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `GET /api/auth/me/`
- `GET/POST /api/tickets/`
- `GET/PATCH/DELETE /api/tickets/<id>/`
- `GET /api/admin/tickets/`
- `PATCH /api/admin/tickets/<id>/status/`
- `GET /api/admin/tickets/stats/`

## Assignment submission checklist

The repository includes the source code, migration, repeatable seed script, example environment file, automated permission tests, architecture notes, this README, and screenshot evidence in `screenshots/`. The included `login.png` and `register.png` files show the main entry workflows; the live preview can be used to demonstrate the seeded user and administrator dashboards.

A live deployment is optional for this assignment. If deployed, replace the local setup URL with the live URL and keep the demo credentials clearly labelled as non-production.

## Known limitations

The assignment version uses JWT access and refresh tokens stored in browser local storage to keep the learning flow small and visible. Access tokens last 30 minutes and the frontend automatically refreshes them for up to 7 days using the refresh token. A production version should consider secure HTTP-only refresh-cookie handling, rate limiting, email verification, audit logs, and a more robust token revocation strategy. Pagination is not included because the core requirements were prioritized.

## AI assistance disclosure

Significant AI assistance was provided by **Manus (OpenAI)** during planning, scaffolding, implementation, code review, documentation, and test preparation. The project owner should review the code, understand the architecture, and be prepared to explain or modify it during the interview.

## Project structure

```text
backend/
  config/                 Django project settings and URLs
  tickets/                User/ticket models, APIs, permissions, tests, seed command
frontend/
  src/                   React pages, components, API helper, and styles
  public/manus-routes.json
architecture.md           Architecture and design decisions
requirements.md           Product requirements record
.env.example              Example environment values
```
