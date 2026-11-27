# TaskFlow - Project & Task Management Platform

![Project Banner](screenshots/banner.webp)

![Project Type](https://img.shields.io/badge/Project_Type-Full--Stack-blue)
![Primary Language](https://img.shields.io/badge/Primary_Language-TypeScript-blue)
![Framework](https://img.shields.io/badge/Framework-React_%2F_Express-orange)
![Runtime / Platform](https://img.shields.io/badge/Runtime_%2F_Platform-Node.js-green)
![Package Manager](https://img.shields.io/badge/Package_Manager-npm-red)
![Build Tool](https://img.shields.io/badge/Build_Tool-Vite-purple)
![Database](https://img.shields.io/badge/Database-PostgreSQL-informational)
![Project Status](https://img.shields.io/badge/Project_Status-Production--Ready-success)
![Project Year](https://img.shields.io/badge/Project_Year-2026-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## Project Overview

TaskFlow is a full-stack project and task management platform built to coordinate teams across multiple isolated workspaces with role-based permissions and transactional state synchronization. It solves the challenge of keeping project plans, Kanban workflows, task checklists, file deliverables, and team activity logs synchronized without conflicting overwrites or unauthorized edits. When connected to the Express and PostgreSQL backend, the platform persists workspaces, sessions, invitations, and binary attachments on the server; when run standalone without a backend URL, it seamlessly falls back to a browser-local demo mode backed by `localStorage` and `IndexedDB`.

## Key Features

- Multi-workspace organization allowing users to switch workspaces, create new workspaces, and manage workspace metadata and member rosters.
- Three-tier Role-Based Access Control (`Administrator`, `Project Manager`, and `Team Member`) enforced server-side in `server/policy.mjs` for workspace settings, project visibility, invitations, task assignments, comments, and attachments.
- Versioned workspace synchronization with PostgreSQL row locking (`FOR UPDATE`) and optimistic concurrency checks that reject stale writes with HTTP `409 Conflict`.
- Interactive Workspace Dashboard featuring live KPI cards, an SVG task activity trend chart (`This week` / `This month`), a CSS conic-gradient status breakdown donut chart, active project progress cards, and upcoming personal tasks.
- Project management views with dual Kanban board (HTML5 drag-and-drop across `To Do`, `In Progress`, `Review`, and `Completed`) and paginated sortable task list (`25` items per page), alongside project activity timelines and member rosters.
- Rich task editor modal supporting subtasks with progress tracking, threaded comments with author-only edit/delete controls, task archiving/restoration, and local or server-backed binary file attachments (`PDF`, `DOCX`, `XLSX`, `PNG`, `JPG`, `ZIP` up to `10 MB`).
- Team member directory, per-member performance metrics table, email invitation lifecycle (`Pending`, `Accepted`, `Expired`, `Revoked`), and per-user notification read tracking.
- CSV report export (`taskflow-tasks.csv`) scoped to active workspace or filtered task views.

## Tech Stack

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| Frontend UI | React 19 & TypeScript | Component-driven SPA interface, strict type models (`src/model.ts`), and responsive workspace views (`src/App.tsx`). |
| Styling & Icons | Tailwind CSS v4 & Lucide React | Design tokens, layout styling (`src/styles.css`), and vector iconography across navigation, modals, and charts. |
| Build Tool | Vite 6 | Fast HMR development server with `/api` proxy and optimized production bundle compilation (`dist/`). |
| Backend Runtime & API | Node.js 22 & Express 5 | RESTful API server (`server/index.mjs`), static SPA hosting, and binary attachment streaming. |
| Schema Validation | Zod v4 | Runtime validation of workspace payloads, auth forms, project/task schemas, and input constraints. |
| Database | PostgreSQL 17 (`pg`) | Relational persistence across 12 normalized and JSONB tables (`server/schema.sql`) with transactional locking. |
| Security & Auth | bcryptjs, Helmet, Cookie-Parser, Express Rate Limit | Password hashing (cost 12), HTTP-only `tf_session` cookies, CSP headers, Origin CSRF checks, and auth rate limiting. |
| Email Delivery | Resend HTTP API (Optional) | Transactional workspace invitation and password recovery emails when `EMAIL_API_KEY` and `EMAIL_FROM` are configured. |
| Containerization | Docker & Docker Compose | Multi-stage Alpine container build (`Dockerfile`) and orchestrated app + PostgreSQL service stack (`compose.yaml`). |

## Application Architecture

TaskFlow follows a clean client-server architecture where the React SPA communicates with a single Express 5 API server over same-origin `/api/*` routes. Requests pass through Helmet security headers, Origin-based CSRF validation, auth rate limiters, and HTTP-only session authentication before reaching transactional PostgreSQL queries and RBAC policy enforcement (`authorizeWorkspace`). Binary task attachments are validated via magic-byte inspection and stored on disk (`.files/`) with metadata indexed in PostgreSQL.

```mermaid
flowchart LR
    Client["React 19 + TypeScript SPA<br/>(src/App.tsx, src/Attachments.tsx)"]
    Demo["Browser Fallback Storage<br/>(localStorage + IndexedDB)"]
    Proxy["Vite Dev Proxy / Static Host<br/>(/api & dist/)"]
    API["Express 5 REST API<br/>(server/index.mjs)"]
    Security["Middleware Layer<br/>(Helmet, Origin CSRF, Rate Limit, tf_session)"]
    Policy["RBAC Policy Engine<br/>(server/policy.mjs)"]
    DB[("PostgreSQL 17<br/>(12 Tables in server/schema.sql)")]
    Files[("Attachment Storage<br/>(.files/ directory)")]
    Email["Resend Email API<br/>(Optional Invites & Resets)"]

    Client -->|"Standalone Demo Mode"| Demo
    Client -->|"/api/* (JSON & Octet-Stream)"| Proxy
    Proxy --> API
    API --> Security
    Security --> Policy
    Policy -->|"ACID Transactions + FOR UPDATE"| DB
    API -->|"Magic-Byte Validated Files"| Files
    API -->|"HTTPS POST (Optional)"| Email
```

## Screenshots / Preview

### 1. Authentication & Workspace Sign-In Screen
![Authentication Screen](screenshots/image1.webp)
Split-screen authentication entry point pairing TaskFlow product highlights on the left with sign-in, account registration, and password-reset flows on the right. When `VITE_API_URL` is omitted, users can also enter the browser-local demo workspace directly from this screen.

### 2. Workspace Dashboard (Project Manager View)
![Project Manager Dashboard](screenshots/image2.webp)
Main executive workspace overview for a Project Manager (`Sarah Wilson`) showing four live KPI cards, a weekly task activity trend chart, a status distribution donut chart across 375 tasks, and active project progress cards.

### 3. Projects Directory & Portfolio Grid (Project Manager View)
![Project Manager Projects Directory](screenshots/image3.webp)
Searchable and status-filterable portfolio grid displaying all nine workspace projects, complete with category icons, descriptions, progress percentages, member avatar stacks, due dates, and completed-to-total task ratios.

### 4. My Tasks — Personal Task Queue (Project Manager View)
![Project Manager Assigned Tasks](screenshots/image4.webp)
Personal task table filtered to the signed-in user (`Assigned to me`), featuring inline completion checkboxes, priority and status pills, overdue date highlighting, and one-click CSV export.

### 5. My Tasks — All Workspace Tasks (Project Manager View)
![Project Manager All Workspace Tasks](screenshots/image5.webp)
Full workspace task table (`All workspace tasks`) aggregating 375 tasks across all accessible projects with live keyword search, status and priority dropdown filters, sorting, and pagination.

### 6. Team Members Directory (Project Manager View)
![Project Manager Team Members](screenshots/image6.webp)
Workspace member directory displaying 30 team members with their initials avatars, job titles, email links, RBAC role badges, assigned task counts, and completion totals.

### 7. Team Invitations Management (Project Manager View)
![Project Manager Invitations](screenshots/image7.webp)
Workspace invitation tracker accessible to `Administrator` and `Project Manager` roles, listing invited email addresses, assigned roles, lifecycle statuses (`Accepted`, `Revoked`, `Pending`, `Expired`), and a `Revoke` action for pending invitations.

### 8. Team Performance Analytics (Project Manager View)
![Project Manager Team Performance](screenshots/image8.webp)
Work-distribution summary table breaking down assigned, in-progress, completed, and overdue task counts alongside visual completion rate progress bars for each team member.

### 9. Notifications & Workspace Activity Feed (Project Manager View)
![Project Manager Notifications](screenshots/image9.webp)
Chronological activity log recording task creations, status updates, and completions across the workspace, complete with per-user unread indicators, click-through task modals, and a `Mark all as read` action.

### 10. Project Kanban Board (Project Manager View)
![Project Manager Kanban Board](screenshots/image10.webp)
Interactive four-column Kanban board (`To Do`, `In Progress`, `Review`, `Completed`) for the `Website Redesign` project supporting HTML5 drag-and-drop status transitions, subtask progress badges, comment counts, and quick column task creation.

### 11. Project Task List View (Project Manager View)
![Project Manager Project List](screenshots/image11.webp)
Tabular list view scoped to `Website Redesign`, offering search, status and priority filtering, sorting by due date, priority, or title, and direct access to the task detail modal.

### 12. Project Activity Timeline (Project Manager View)
![Project Manager Project Activity](screenshots/image12.webp)
Project-scoped activity stream filtering workspace events exclusively to tasks belonging to `Website Redesign` so leads can audit recent progress and handovers.

### 13. Project Members Roster (Project Manager View)
![Project Manager Project Members](screenshots/image13.webp)
Dedicated project roster displaying only the members assigned to `Website Redesign` along with their project-specific assigned and completed task counts.

### 14. Workspace & Profile Settings (Project Manager View)
![Project Manager Settings](screenshots/image14.webp)
Centralized settings view enabling profile updates, workspace metadata editing, PostgreSQL-backed CSV task exports, and restoration of archived tasks.

### 15. Workspace Dashboard (Team Member Role-Scoped View)
![Team Member Dashboard](screenshots/image15.webp)
Role-scoped dashboard for a `Team Member` (`Alex Morgan`), demonstrating RBAC filtering where KPI cards, activity charts, and status counts reflect only the four projects the member belongs to (`173` tasks).

### 16. Projects Directory (Team Member Role-Scoped View)
![Team Member Projects](screenshots/image16.webp)
Filtered projects catalog displaying strictly the four projects where `Alex Morgan` is listed in `project_members`, hiding unrelated workspace initiatives.

### 17. My Tasks — Assigned Tasks (Team Member View)
![Team Member My Tasks](screenshots/image17.webp)
Personal task queue showing the 20 tasks assigned to `Alex Morgan`, where the member can update statuses, manage subtasks, post comments, and upload attachments.

### 18. Team Members Directory (Team Member View)
![Team Member Directory](screenshots/image18.webp)
Workspace member cards visible to a `Team Member`, with the `Invitations` count showing `0` because invitation details are withheld from non-manager roles by the server policy.

### 19. Team Performance Analytics (Team Member View)
![Team Member Performance](screenshots/image19.webp)
Performance breakdown calculated from tasks within the Team Member's authorized projects, preserving project-level confidentiality across the workspace.

### 20. Notifications & Activity Feed (Team Member View)
![Team Member Notifications](screenshots/image20.webp)
Activity feed scoped to `88` unread events derived exclusively from tasks in projects that include the signed-in Team Member.

### 21. Project Kanban Board (Team Member View)
![Team Member Kanban Board](screenshots/image21.webp)
Interactive Kanban board for `Website Redesign` rendered from a Team Member session, allowing drag-and-drop updates on assigned tasks and collaborative commenting.

### 22. Project Task List View (Team Member View)
![Team Member Project List](screenshots/image22.webp)
Tabular list view of `Website Redesign` tasks with real-time search and filter controls for Team Member execution workflows.

### 23. Project Activity Timeline (Team Member View)
![Team Member Project Activity](screenshots/image23.webp)
Project-specific event feed showing task creation and completion milestones for `Website Redesign` from a Team Member perspective.

### 24. Project Members Roster (Team Member View)
![Team Member Project Members](screenshots/image24.webp)
Project team grid displaying collaborators on `Website Redesign` along with their respective task assignments and completions.

### 25. Workspace & Profile Settings (Team Member View)
![Team Member Settings](screenshots/image25.webp)
Settings page for a `Team Member`, allowing personal profile updates and CSV export while keeping administrative actions like workspace deletion restricted to `Administrator` accounts.

### 26. Interactive Help & Getting Started Toast Notification
![Help Toast Notification](screenshots/image26.webp)
Workspace dashboard showing the accessible `role="status"` toast banner triggered by the sidebar `Help & getting started` control, guiding new users to create a project, add tasks, and invite teammates.

## Prerequisites

- **Node.js** `22.x` or later (uses built-in `node --test`, `node:crypto`, and ESM modules; matches `Dockerfile` `node:22-alpine`).
- **npm** `10.x` or later (bundled with Node.js).
- **PostgreSQL** `17` (or `15+` with `jsonb` and `gen_random_uuid`/standard SQL support) for full-stack mode.
- **Docker & Docker Compose** (optional, for containerized database or full-stack deployment).

## Installation & Setup

1. Clone the repository and enter the project directory:
   ```bash
   git clone https://github.com/weztcy/TaskFlow-Project-Task-Management-Platform.git
   cd "TaskFlow - Project & Task Management Platform"
   ```
2. Install Node.js dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables by copying `.env.example` to `.env` and adjusting credentials as needed:
   ```bash
   cp .env.example .env
   ```
4. Start PostgreSQL locally (or launch only the database container via Docker Compose):
   ```bash
   docker compose up -d db
   ```
5. Build the frontend assets and initialize the database schema (the Express server automatically applies `server/schema.sql` on startup):
   ```bash
   npm run build
   ```
6. (Optional) Seed realistic sample workspaces, 30 team members, projects, tasks, and sample file attachments by setting `TASKFLOW_SEED_PASSWORD` (12–72 bytes) and running the seed script:
   ```bash
   TASKFLOW_SEED_PASSWORD="YourStrongLocalSeedPassword!" node scripts/seed-db.mjs
   ```

## Usage

You can run TaskFlow either in full-stack development mode (Vite dev server + Express API), production server mode, or Docker Compose mode.

1. **Full-Stack Development (Terminal 1 — Backend API on port `3001`):**
   ```bash
   npm run server
   ```
2. **Full-Stack Development (Terminal 2 — Vite SPA on port `5173` with `/api` proxy):**
   ```bash
   npm run dev
   ```
   Open `http://127.0.0.1:5173` in your browser, register a new account (or sign in with seeded credentials), and start creating projects and tasks.
3. **Production Preview / Single-Port Mode (Frontend `dist/` served by Express on port `3001`):**
   ```bash
   npm run build
   npm run server
   ```
   Access the integrated application at `http://localhost:3001`.
4. **Full Containerized Stack (Docker Compose):**
   ```bash
   docker compose up --build -d
   ```

## Environment Variables

TaskFlow uses environment variables for PostgreSQL connectivity, HTTP origin verification, port binding, attachment storage, seeding, and optional email delivery via Resend.

| Variable | Description | Example |
| :--- | :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string used by `pg.Pool` and seed/test scripts. | `postgresql://taskflow:taskflow_local_only@localhost:5432/taskflow` |
| `APP_URL` | Allowed origin URL used for CSRF origin validation and email links. | `http://localhost:3001` |
| `PORT` | Port on which the Express backend listens (`0.0.0.0`). | `3001` |
| `TASKFLOW_PORT` | Host port mapped by `compose.yaml` to container port `3001`. | `3001` |
| `POSTGRES_PASSWORD` | PostgreSQL password used by the `db` and `app` services in `compose.yaml`. | `taskflow_local_only` |
| `VITE_API_URL` | Frontend API base path (`/` for same-origin proxy/server, omit for browser demo mode). | `/` |
| `FILE_STORAGE_DIR` | Directory path where uploaded binary task attachments are stored. | `/app/.files` |
| `TASKFLOW_SEED_PASSWORD` | Required 12–72 byte password when running `scripts/seed-db.mjs`. | `StrongLocalSeedPass2026` |
| `EMAIL_API_KEY` | Optional Resend API key for sending invitations and password reset emails. | `re_xxxxxxxxx` |
| `EMAIL_FROM` | Optional verified sender address for Resend email delivery. | `TaskFlow <noreply@yourdomain.com>` |

```dotenv
DATABASE_URL=postgresql://taskflow:taskflow_local_only@localhost:5432/taskflow
APP_URL=http://localhost:3001
PORT=3001
TASKFLOW_PORT=3001
TASKFLOW_SEED_PASSWORD=
VITE_API_URL=/
EMAIL_API_KEY=
EMAIL_FROM=
POSTGRES_PASSWORD=taskflow_local_only
```

## API Documentation

The Express 5 backend exposes 15 REST endpoints under `/api` (documented in detail in [API.md](API.md)). All authenticated endpoints validate the `tf_session` HTTP-only cookie, and mutating endpoints enforce Origin checks and Zod schema validation.

| Method | Endpoint | Description | Authentication |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Verifies API uptime and PostgreSQL `SELECT 1` connectivity. | Public |
| `POST` | `/api/auth/register` | Registers a user, creates an initial workspace or accepts an invite, and sets `tf_session`. | Public |
| `POST` | `/api/auth/login` | Authenticates email/password with `bcryptjs`, optionally accepts an invite, and sets `tf_session`. | Public |
| `POST` | `/api/auth/logout` | Deletes the active session hash from PostgreSQL and clears `tf_session`. | Public / Session |
| `POST` | `/api/auth/forgot` | Generates a 64-hex reset token (1-hour TTL) and emails a recovery link via Resend. | Public |
| `POST` | `/api/auth/reset` | Validates the reset token, updates the password hash, and invalidates all sessions. | Public |
| `GET` | `/api/session` | Returns the authenticated user profile and all accessible workspaces. | Authenticated (`tf_session`) |
| `PUT` | `/api/profile` | Updates the authenticated user's display `name` and job `title`. | Authenticated (`tf_session`) |
| `POST` | `/api/workspaces` | Creates a new workspace and assigns the creator as `Administrator`. | Authenticated (`tf_session`) |
| `PUT` | `/api/workspaces/:id` | Synchronizes versioned workspace state with `FOR UPDATE` locking and RBAC checks. | Workspace Member |
| `DELETE` | `/api/workspaces/:id` | Permanently deletes a workspace and cascades child records. | `Administrator` |
| `GET` | `/api/tasks/:taskId/attachments` | Lists file attachment metadata for an authorized task. | Project Member / Admin |
| `POST` | `/api/tasks/:taskId/attachments` | Uploads a binary attachment (`application/octet-stream`, max `10 MB`) with magic-byte validation. | Project Member / Admin |
| `GET` | `/api/tasks/:taskId/attachments/:id` | Streams a stored attachment with `Content-Disposition` download headers. | Project Member / Admin |
| `DELETE` | `/api/tasks/:taskId/attachments/:id` | Deletes an attachment record from PostgreSQL and unlinks the file from disk. | Uploader / Manager / Admin |

Example health check and state sync error response (`409 Conflict` on stale workspace version):

```bash
curl -i http://localhost:3001/api/health
```

```json
{
  "ok": true,
  "database": "postgresql"
}
```

## API Integration

TaskFlow integrates both its internal REST API (consumed by the React SPA) and an optional external transactional email service for invitation and password recovery workflows.

| API / Service | Purpose | Usage |
| :--- | :--- | :--- |
| Internal TaskFlow REST API (`/api/*`) | Synchronizes auth sessions, workspace state, activity reads, and binary file attachments. | Consumed via `fetch(..., { credentials: 'include' })` in `src/App.tsx` and `src/Attachments.tsx`. |
| Resend Emails API (`https://api.resend.com/emails`) | Delivers workspace invitation links and password reset tokens over HTTPS. | Invoked in `server/index.mjs` (`sendEmail`) when `EMAIL_API_KEY` and `EMAIL_FROM` are set. |

## Database Configuration

TaskFlow persists all relational and JSONB workspace data in PostgreSQL using the schema defined in [server/schema.sql](server/schema.sql), comprising twelve tables: `users`, `sessions`, `workspaces`, `workspace_members`, `projects`, `project_members`, `tasks`, `invitations`, `activities`, `activity_reads`, `reset_tokens`, and `attachments`.

1. Ensure PostgreSQL is running and `DATABASE_URL` in `.env` points to a valid database and role.
2. Start the backend server (`npm run server`); `server/index.mjs` automatically executes `server/schema.sql` (`CREATE TABLE IF NOT EXISTS ...`) on startup:
   ```bash
   npm run server
   ```
3. To populate synthetic multi-workspace demo data (`Atlas & Row Studio` and `Atlas & Row Operations`), run the idempotent advisory-locked seed script:
   ```bash
   TASKFLOW_SEED_PASSWORD="YourStrongLocalSeedPassword!" node scripts/seed-db.mjs
   ```

## Authentication & Authorization

Authentication and authorization are implemented end-to-end across `server/index.mjs` and `server/policy.mjs` to protect multi-tenant workspace boundaries and prevent privilege escalation.

- **Session Tokens & Password Hashing:** Passwords require 10–128 characters and are hashed with `bcryptjs` (cost factor `12`). Login and registration issue a 64-character cryptographic hex token stored as a SHA-256 digest in `sessions` with a 7-day expiration inside an `httpOnly`, `sameSite=lax` cookie (`tf_session`).
- **CSRF & Abuse Protections:** Mutating `/api/*` requests verify `req.headers.origin` against `APP_URL` or `http://${req.headers.host}`, while `/api/auth/*` endpoints enforce a rate limit of 50 requests per 15 minutes per IP and Helmet configures strict Content Security Policy headers.
- **Role-Based Access Control (RBAC):** `authorizeWorkspace` enforces three workspace roles: `Administrator` (full workspace settings, role management, deletion, and all projects), `Project Manager` (project CRUD, invitations excluding administrators, and task management across assigned projects), and `Team Member` (scoped strictly to `project_members`, able to comment under their own identity, manage subtasks, create self-assigned/unassigned tasks, and edit tasks assigned to them).
- **Attachment Security:** File uploads validate both extension and binary magic bytes (`%PDF-`, PNG signature, JPEG `0xFF 0xD8`, or ZIP/Office `PK` header) before storing under `.files/<uuid>.<ext>`.

## Testing

TaskFlow includes both zero-dependency unit tests for RBAC authorization rules and end-to-end PostgreSQL integration tests using Node's built-in test runner (`node:test`).

- **RBAC Policy Unit Tests (`server/policy.test.mjs`):** 9 unit tests verifying task completion permissions, role-escalation blocks, task deletion guards, project membership checks, administrator retention, comment impersonation prevention, and invitation role boundaries.
- **PostgreSQL API Integration Tests (`server/integration.test.mjs`):** End-to-end test suite covering unauthenticated `401` rejections, user registration, workspace CRUD, optimistic concurrency `409` conflicts, RBAC `403` enforcement, binary PDF attachment upload/download/delete, Origin CSRF rejection, and single-use password reset tokens.

```bash
# Run the RBAC unit test suite
npm test

# Run the PostgreSQL integration suite (requires running server on port 3001 and PostgreSQL)
node --test server/integration.test.mjs
```

## Build & Deployment

TaskFlow builds into a unified single-container Node.js service where Express serves both the REST API and the compiled Vite frontend bundle (`dist/`).

1. Run the type-checker (`tsc -b`) and Vite production bundler (`vite build`) via [scripts/build.mjs](scripts/build.mjs):
   ```bash
   npm run build
   ```
2. Deploy with Docker and Docker Compose using the multi-stage [Dockerfile](Dockerfile) (`node:22-alpine`) and [compose.yaml](compose.yaml), which provisions a healthy `postgres:17-alpine` database and mounts persistent volumes for `postgres_data` and `/app/.files`:
   ```bash
   docker compose up --build -d
   ```
3. Verify the running container health endpoint:
   ```bash
   curl http://localhost:3001/api/health
   ```

## Contributing

Contributions to TaskFlow are welcome. Please follow this standard workflow when proposing changes:

1. Fork the repository.
2. Create a branch for the change (`git checkout -b feature/your-feature-name`).
3. Make and test the changes (`npm test` and `npm run build`).
4. Commit and push the branch to your fork.
5. Open a pull request with a clear explanation of the change and test results.

## License

This project is licensed under the MIT License.
See the [LICENSE](LICENSE) file for details.

## Author & Contact

**Yohanes Dimas Pratama**

- GitHub: [github.com/weztcy](https://github.com/weztcy)
- Portfolio: [yohanesdimas.com](https://yohanesdimas.com)
- LinkedIn: [linkedin.com/in/yohanes-dimas](https://www.linkedin.com/in/yohanes-dimas)
