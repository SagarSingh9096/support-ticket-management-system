# Product Requirements

## Goal

Build a clear support ticket management system for regular users and administrators. The application must use real persistence and enforce permissions on the backend.

## Required workflows

- Users can register, log in, log out, and see only their own tickets.
- New registrations are always regular users.
- Users can create tickets with a title, description, and Low/Medium/High priority.
- New tickets start with Open status.
- Users can view ticket details and can edit or delete only their own Open tickets.
- Administrators can see all tickets, search by title, filter by status and priority, and change ticket status to Open, In Progress, or Resolved.
- The interface must work on desktop and mobile and must show validation, loading, empty, success, and failure states.

## Quality and submission

- Passwords must be hashed.
- Server-side validation and backend access control are mandatory.
- SQLite data must persist between server restarts.
- Include seed data, setup instructions, demo credentials, screenshots, and known limitations.
- Disclose significant AI assistance in the README.
