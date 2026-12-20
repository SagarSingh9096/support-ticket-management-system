# Architecture and Design

## Technology architecture

The project is a simple full-stack application with a Django REST Framework API and a React/Vite client. SQLite stores users and tickets. The React development server runs on port 3000 and proxies `/api` requests to Django on port 8000.

Backend modules are separated into settings, models, serializers, permissions, views, URLs, and a seed command. The frontend uses small reusable components, a lightweight authentication context, and API helpers so a new developer can follow the request flow from screen to endpoint.

## Design direction

Three possible directions were considered: a quiet service-desk workspace (0.55), a bold operations console (0.25), and a playful help center (0.20). The selected direction is the quiet service-desk workspace.

### Design movement

Calm editorial utility: a practical interface that feels dependable rather than corporate or noisy.

### Core principles

1. Make the next action obvious.
2. Use status and priority as readable visual signals, not decoration.
3. Keep forms short and forgiving.
4. Make mobile layouts feel intentional, not compressed.

### Color philosophy

Deep navy provides trust and legibility, while teal is the signature action color for creating and resolving work. Warm off-white surfaces reduce glare and help cards feel approachable. Amber and red are reserved for priority and destructive feedback.

### Layout paradigm

A left rail on larger screens becomes a compact top bar on mobile. The main content uses an asymmetric header-and-workspace layout rather than a centered marketing grid.

### Signature elements

- A teal vertical accent on key dashboard headings.
- Ticket cards with compact status and priority chips.
- Plain-language helper text under actions and forms.

### Interaction philosophy

Every destructive action is explicit, every mutation gives feedback, and disabled actions explain why they are unavailable. Filters update the admin list without requiring a separate submit step.

### Animation

Use short, subtle fades for alerts and card transitions. Avoid bouncing or decorative motion in this productivity tool.

### Typography system

Use system sans-serif fonts for reliability and easy local setup. Headings are bold and compact; body text is 15–16px with comfortable line height. Labels are medium weight and always visible.

### Brand essence

A straightforward workspace for turning support requests into visible progress. Personality: clear, calm, dependable.

### Brand voice

Headlines and buttons use direct verbs. Example lines: “Keep every request moving.” and “Create your first ticket when something needs attention.”

### Wordmark and signature color

The wordmark is represented by a simple ticket-shaped mark beside “Deskflow”. The signature brand color is `#0f8b8d`, a steady teal used for primary actions and focus states.
