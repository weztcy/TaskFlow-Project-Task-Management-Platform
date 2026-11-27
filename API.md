# TaskFlow — API Documentation

**TaskFlow** is a project and task management platform with a multi-workspace architecture, role-based access control (RBAC), versioned workspace state synchronization (optimistic concurrency control), activity logs with per-user read status, email-based account recovery, and task file attachments.

- **Language & Runtime:** Node.js 22 (ESM `.mjs`) with **Express 5** (`^5.1.0`) framework & **Zod v4** (`^4.0.0`) schema validation
- **Database:** PostgreSQL (`pg` `^8.16.0`, schema in `server/schema.sql`)
- **Default Port:** `3001` (configured via `PORT`, listening on `0.0.0.0:3001`), with Vite dev proxy (`/api` -> `http://127.0.0.1:3001`) or served directly alongside the `dist/` SPA build on port `3001`
- **API Scope:** 15 HTTP REST endpoints under the `/api` prefix (service health, authentication & account recovery, session & profile, workspace management & state synchronization, and task file attachments)

---

## 1. General Information & Base URL

### Base URL
- **Direct backend / Docker:** `http://localhost:3001/api` (or `http://127.0.0.1:3001/api`, port configured via `PORT` / `TASKFLOW_PORT`, default `3001`)
- **Via Vite Dev Proxy (frontend development):** `http://localhost:5173/api` (forwards `/api` to `http://127.0.0.1:3001`)
- *(Note: Beyond `/api/*`, the Express server also serves static frontend files from `dist/` and SPA fallback `GET /{*path}` -> `dist/index.html`.)*

### Request & Response Format
- **General Content-Type:** `application/json` (JSON body size limit: `2mb`).
- **Content-Type Exceptions:**
  - `POST /api/tasks/:taskId/attachments`: must use `Content-Type: application/octet-stream` with raw binary body (max `10mb`) and `X-File-Name` header.
  - `GET /api/tasks/:taskId/attachments/:id`: returns binary file according to stored MIME type with `Content-Disposition: attachment; filename*=UTF-8''...` header.
- **Timestamp & Date Format:**
  - Timestamps (`createdAt`, `completedAt`, `at`, `activities.at`, `attachments.at`): ISO-8601 UTC datetime (example: `2026-11-27T07:20:00.000Z`).
  - Project/task dates (`start`, `due`): ISO date string `YYYY-MM-DD` or empty string `""`.
- **ID & Token Types:**
  - Server-generated user, activity, and attachment IDs: UUID v4 (`crypto.randomUUID()`).
  - Client-provided workspace, project, task, subtask, comment, and invitation IDs (Zod-validated): `string` with length 1–100 characters.
  - Session, password reset, and invitation tokens: 64 hexadecimal characters (32 random bytes `crypto.randomBytes(32).toString('hex')`), stored in PostgreSQL as a SHA-256 hash (`token_hash`).

---

## 2. Authentication & Authorization

### Authentication Mechanism
TaskFlow uses an HTTP-only **Session Cookie** named `tf_session`:
1. On `POST /api/auth/register` and `POST /api/auth/login`, the server generates a random 64-char hex token, stores its SHA-256 hash in the `sessions` table (`expires_at = now() + interval '7 days'`), and sends the cookie:
   - `Name`: `tf_session`
   - `httpOnly`: `true`
   - `sameSite`: `'lax'`
   - `secure`: `true` if `NODE_ENV === 'production'`, `false` otherwise
   - `maxAge`: `604800000` ms (7 days)
   - `path`: `'/'`
2. The `authentication` middleware reads `req.cookies.tf_session`, matches `digest(raw)` against the `sessions` table with `expires_at > now()`, and populates `req.user` from `users.profile`.
3. `POST /api/auth/logout` deletes the session row in PostgreSQL and clears the `tf_session` cookie.
4. `POST /api/auth/reset` transactionally deletes **all** sessions and reset tokens belonging to the user.

### CSRF Protection / Origin Check
For all `/api` requests other than `GET`, `HEAD`, and `OPTIONS`, if `req.headers.origin` is present, its value must match `APP_URL` (default `http://localhost:3001`) or `http://${req.headers.host}`. If it does not match, the server returns `403`.

### Roles & Permissions (RBAC)
Membership in each workspace is stored in the `workspace_members` table with three roles (`Administrator`, `Project Manager`, `Team Member`) and enforced by `server/policy.mjs` (`authorizeWorkspace`) as well as route guards in `server/index.mjs`:

| Role | Description | Actual Permissions in Code (`index.mjs` & `policy.mjs`) |
| :--- | :--- | :--- |
| **Administrator** | Workspace owner / full admin | Views all projects, activities, and invitations in the workspace. Can update workspace name/description, change member roles (at least 1 `Administrator` must remain), delete workspace (`DELETE /api/workspaces/:id`), create/update/delete projects, invite any role including `Administrator`, revoke invitations, create/update/delete tasks, manage all task attachments, and comment under their own identity. |
| **Project Manager** | Project & operations team manager | Views projects where they are in `project_members` and related activities. Can create/update/delete projects (and project memberships), invite `Project Manager` or `Team Member` (forbidden from inviting `Administrator`), revoke invitations, create/update/delete all tasks in their projects, and delete any attachment on projects they can access. Cannot update workspace name/description, member roles (`people`), or delete the workspace. |
| **Team Member** | Task execution member | Only views projects that include them in `project_members`, activities on tasks in those projects (or their own activities without a `taskId`), and receives an empty `invitations` list (`[]`). Cannot modify workspace, projects, members, invitations, or delete tasks. In projects they belong to: can create new tasks (only unassigned or `assignee == userId`), add/edit/delete their own comments, modify `subtasks`, and specifically on tasks where they were the **previous assignee (`old.assignee === userId`)** can update `title`, `description`, `status`, `priority`, `start`, `due`, and `label`. On task attachments: can view, upload, download, and only delete attachments uploaded by themselves. |
| **Public (Unauthenticated)** | Unauthenticated visitor | Can only access `GET /api/health` and `/api/auth/*` (`register`, `login`, `logout`, `forgot`, `reset`). |

---

## 3. Standard Response Format & Error Handling

### Success Response Pattern
The TaskFlow API returns JSON directly matching each resource's structure:
- **Full session state (`register`, `login`, `GET /api/session`):**
  ```json
  {
    "user": { "id": "...", "name": "...", "email": "...", "role": "Administrator", "color": "#dfece3", "title": "" },
    "workspaces": [ ... ],
    "currentWorkspace": "<first_workspace_id>"
  }
  ```
- **Single resource / workspace object:** Direct JSON object (`User`, `Workspace`, `Attachment`, or `{"ok": true}`).
- **Collection (`GET /api/tasks/:taskId/attachments`):** Direct JSON array `[ ... ]`.

### Error Response Pattern
All errors are returned as a JSON object with a single string key `"error"`:
```json
{
  "error": "Error message in English."
}
```
Handling in the global error middleware (`server/index.mjs` line 50):
- `z.ZodError` -> `400` with joined issues: `"<path>: <message>; ..."`
- PostgreSQL error code `23505` (unique key violation) -> `409` `"That email or record already exists."`
- `err.type === 'entity.too.large'` -> `413` `"The file or request is too large."`
- `HttpError` (`policy.mjs`) -> custom `err.status` with `err.message`
- Unmatched `/api/*` routes -> `404` `"Endpoint not found."`
- Other unexpected errors -> `500` `"Something went wrong. Please try again."`

### HTTP Status Code Table
| Status Code | Usage Condition |
| :--- | :--- |
| `200 OK` | Request succeeded (`login`, `logout`, `forgot`, `reset`, `GET /session`, `PUT /profile`, `PUT/DELETE /workspaces/:id`, `GET/DELETE /attachments`, `GET /health`). |
| `201 Created` | New account registered (`register`), new workspace created (`POST /workspaces`), or new attachment uploaded (`POST /tasks/:taskId/attachments`). |
| `400 Bad Request` | Zod validation failed, workspace ID mismatch, duplicate IDs across collections, `due < start` date, domain rule validation (`policy.mjs` / invitation), invalid or expired reset/invitation token, or invalid file upload/extension/magic bytes. |
| `401 Unauthorized` | `tf_session` cookie missing, session not found/expired, or wrong login email/password. |
| `403 Forbidden` | Disallowed Origin, RBAC permission violation (`policy.mjs`), not a member of `project_members`, `Team Member` attempting to delete another user's attachment, or non-`Administrator` attempting to delete a workspace. |
| `404 Not Found` | `/api/*` endpoint not found, user is not a workspace member (`membership`), task not found (`taskAccess`), or attachment not found. |
| `409 Conflict` | Email already registered (unique violation `23505`) or workspace version conflict (`before.version !== v.version` on `PUT /api/workspaces/:id`). |
| `413 Payload Too Large` | JSON body exceeds `2mb` or binary upload exceeds `10mb`. |
| `500 Internal Server Error` | Unhandled internal server / database error. |
| `502 Bad Gateway` | Resend email provider (`https://api.resend.com/emails`) rejected the email delivery request. |
| `503 Service Unavailable` | `POST /api/auth/forgot` called when `EMAIL_API_KEY` is not configured on the server. |

---

## 4. Endpoint Summary (Quick Reference)

| Module | Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- | :--- |
| Health | `GET` | `/api/health` | Public | Check API & PostgreSQL connection |
| Auth & Recovery | `POST` | `/api/auth/register` | Public | Register account & initial workspace / accept invite |
| Auth & Recovery | `POST` | `/api/auth/login` | Public | Sign in, accept optional invite, & set session |
| Auth & Recovery | `POST` | `/api/auth/logout` | Public / Session | Delete session & clear cookie |
| Auth & Recovery | `POST` | `/api/auth/forgot` | Public | Send password reset link email |
| Auth & Recovery | `POST` | `/api/auth/reset` | Public | Reset password using 64-hex token |
| Session & Profile | `GET` | `/api/session` | Logged In | Load user profile & all workspaces |
| Session & Profile | `PUT` | `/api/profile` | Logged In | Update user name & `title` |
| Workspace | `POST` | `/api/workspaces` | Logged In | Create new workspace |
| Workspace | `PUT` | `/api/workspaces/:id` | Member (per-change RBAC) | Full versioned workspace state sync |
| Workspace | `DELETE` | `/api/workspaces/:id` | Administrator | Permanently delete workspace (cascade) |
| Task Attachments | `GET` | `/api/tasks/:taskId/attachments` | Project member / Admin | List attachment metadata for a task |
| Task Attachments | `POST` | `/api/tasks/:taskId/attachments` | Project member / Admin | Upload binary attachment file (max 10 MB) |
| Task Attachments | `GET` | `/api/tasks/:taskId/attachments/:id` | Project member / Admin | Download attachment file |
| Task Attachments | `DELETE` | `/api/tasks/:taskId/attachments/:id` | Uploader / Manager / Admin | Delete attachment from database & disk |

---

## 5. Endpoint Details by Module

### 5.1 Service Health

#### `GET /api/health`
- **Description & Business Behavior:** Executes a `SELECT 1` query against the PostgreSQL pool to verify the API and database are active.
- **Access / Authentication:** Public.
- **Success Response (`200 OK`):**
  ```json
  {
    "ok": true,
    "database": "postgresql"
  }
  ```
- **Error Response:** `500` if the database query fails.
- **Example `curl`:**
  ```bash
  curl -i http://localhost:3001/api/health
  ```

---

### 5.2 Authentication & Account Recovery

*(All `/api/auth/*` routes are protected by a rate limit of 50 requests / 15 minutes per IP.)*

#### `POST /api/auth/register`
- **Description & Business Behavior:** Registers a new user with `role: "Administrator"` in the initial profile and `color: "#dfece3"`. If `invite` is provided, accepts the valid invitation and adds the user to the inviter's workspace with the invited role; if `invite` is omitted, automatically creates a new workspace named `"<first_word_of_name>’s Workspace"` with the user as `Administrator`. Returns the full session state along with the `tf_session` cookie.
- **Access / Authentication:** Public.
- **Request Body:**

| Name | Type | Required | Validation / Rules | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | `trim`, min 1, max 200 chars | Full name |
| `email` | `string` | Yes | Valid email, normalized to lowercase, unique in `users` table | Account email address |
| `password` | `string` | Yes | Min 10, max 128 chars (bcrypt-hashed cost 12) | Password |
| `invite` | `string` | No | If provided: raw invitation token (64 hex) with `Pending` status, unexpired, and matching email | Optional invitation token |

```json
{
  "name": "Nadia Putri",
  "email": "nadia@example.com",
  "password": "PasswordAman2026"
}
```
- **Success Response (`201 Created`):** `{user, workspaces, currentWorkspace}` object accompanied by `Set-Cookie: tf_session=...` header.
- **Error Response:** `400` (Zod validation or invalid invitation), `403` (Origin check), `409` (`23505` email already registered), `413`, `429`, `500`.
- **Example `curl`:**
  ```bash
  curl -i -c cookies.txt -X POST http://localhost:3001/api/auth/register \
    -H "Content-Type: application/json" \
    -d '{"name":"Nadia Putri","email":"nadia@example.com","password":"PasswordAman2026"}'
  ```

#### `POST /api/auth/login`
- **Description & Business Behavior:** Verifies email (lowercase) and bcrypt password. If `invite` is provided, transactionally processes invitation acceptance before creating the session. Returns the full session state and sets the `tf_session` cookie.
- **Access / Authentication:** Public.
- **Request Body:**

| Name | Type | Required | Validation / Rules | Description |
| :--- | :--- | :--- | :--- | :--- |
| `email` | `string` | Yes | Valid email format | Account email |
| `password` | `string` | Yes | String, max 128 chars | Password |
| `invite` | `string` | No | Optional raw invitation token | Token to join a new workspace simultaneously on login |

- **Success Response (`200 OK`):** `{user, workspaces, currentWorkspace}` object accompanied by `Set-Cookie: tf_session=...` header.
- **Error Response:** `400` (Zod validation or invalid `invite`), `401` (`"Email or password is incorrect."`), `403`, `429`, `500`.

#### `POST /api/auth/logout`
- **Description & Business Behavior:** Deletes the session token from the `sessions` table (if the `tf_session` cookie is present) and clears the `tf_session` cookie in the browser.
- **Access / Authentication:** Public / Authenticated.
- **Success Response (`200 OK`):** `{"ok": true}`
- **Error Response:** `403`, `429`, `500`.

#### `POST /api/auth/forgot`
- **Description & Business Behavior:** Checks whether `EMAIL_API_KEY` is configured on the server (if not, returns `503`). If an account with that email is found, creates a 64-char hex reset token valid for 1 hour in `reset_tokens` and sends the link `${APP_URL}/?reset=${raw}` via the Resend API (`EMAIL_FROM`). Always returns `200` even if the email is not found.
- **Access / Authentication:** Public.
- **Request Body:**

| Name | Type | Required | Validation / Rules | Description |
| :--- | :--- | :--- | :--- | :--- |
| `email` | `string` | Yes | Valid email format | Recipient email address for reset link |

- **Success Response (`200 OK`):**
  ```json
  {
    "message": "If that account exists, a reset link has been sent."
  }
  ```
- **Error Response:** `400`, `403`, `429`, `502` (rejected by Resend provider), `503` (`EMAIL_API_KEY` not set), `500`.

#### `POST /api/auth/reset`
- **Description & Business Behavior:** Deletes and returns `user_id` from `reset_tokens` where the token hash matches and `expires_at > now()` (single-use). Updates `password_hash` (bcrypt cost 12) and deletes **all** `sessions` and `reset_tokens` belonging to that user in a single transaction.
- **Access / Authentication:** Public.
- **Request Body:**

| Name | Type | Required | Validation / Rules | Description |
| :--- | :--- | :--- | :--- | :--- |
| `token` | `string` | Yes | Exact length 64 chars | Reset token from URL query `?reset=...` |
| `password` | `string` | Yes | Min 10, max 128 chars | New password |

- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Password updated. You can sign in now."
  }
  ```
- **Error Response:** `400` (Zod validation or invalid/expired token), `403`, `429`, `500`.

---

### 5.3 Session & User Profile

#### `GET /api/session`
- **Description & Business Behavior:** Returns the active user profile along with all workspaces they are a member of (each loaded with `people`, `projects`, `tasks`, up to 500 latest `activities` with `read` status, and role-filtered `invitations`).
- **Access / Authentication:** Authenticated user (`tf_session`).
- **Success Response (`200 OK`):** `{user, workspaces, currentWorkspace}` object.
- **Error Response:** `401`, `500`.

#### `PUT /api/profile`
- **Description & Business Behavior:** Updates `name` and `title` in the current user's `users.profile` JSON object.
- **Access / Authentication:** Authenticated user.
- **Request Body:**

| Name | Type | Required | Validation / Rules | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | `trim`, min 1, max 200 chars | New display name |
| `title` | `string` | No | Max 100 chars | User job title / descriptive role |

- **Success Response (`200 OK`):** Updated `User` profile object.
- **Error Response:** `400`, `401`, `403`, `500`.
- **Example `curl`:**
  ```bash
  curl -i -b cookies.txt -X PUT http://localhost:3001/api/profile \
    -H "Content-Type: application/json" \
    -d '{"name":"Nadia Putri","title":"Lead Designer"}'
  ```

---

### 5.4 Workspace Management & State Synchronization

#### `POST /api/workspaces`
- **Description & Business Behavior:** Creates a new workspace with a client-provided ID and adds the creator as `Administrator` in `workspace_members`.
- **Access / Authentication:** Authenticated user.
- **Request Body:**

| Name | Type | Required | Validation / Rules | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | 1–100 chars, unique in `workspaces` table | Workspace ID |
| `name` | `string` | Yes | `trim`, min 1, max 200 chars | Workspace name |
| `description` | `string` | Yes | Max 2,000 chars | Workspace description |

- **Success Response (`201 Created`):** Full `Workspace` object (calls `loadWorkspace`).
  ```json
  {
    "id": "ws-1",
    "name": "Product Studio",
    "description": "Tim pengembangan produk",
    "version": 1,
    "people": [ ... ],
    "projects": [],
    "tasks": [],
    "activities": [],
    "invitations": []
  }
  ```
- **Error Response:** `400`, `401`, `403`, `409` (`23505` workspace ID already exists), `500`.

#### `PUT /api/workspaces/:id`
- **Description & Business Behavior:** Transactional full workspace state synchronization endpoint (`SELECT ... FOR UPDATE` on the workspace row):
  1. Validates the entire JSON structure via the `workspace` Zod schema and ensures `body.id === params.id`.
  2. Verifies optimistic concurrency (`before.version === v.version`), throwing `409 Conflict` if mismatched.
  3. Runs `authorizeWorkspace(before, v, req.user.id, memberRole)` to enforce granular RBAC per change on `name`, `description`, `people`, `projects`, `tasks`, `comments`, and `invitations`.
  4. Ensures no duplicate IDs across `projects`, `tasks`, and `invitations`, and validates `due >= start` on projects and tasks.
  5. Increments workspace `version` (`version + 1`), syncs member roles, projects & project memberships, tasks (automatically preserves `createdAt`, sets/clears `completedAt` based on `Completed` status), marks read activities (`activity_reads`), creates automatic activity logs for created/updated/deleted tasks and new invitations, and sends new invitation emails via Resend if `EMAIL_API_KEY` & `EMAIL_FROM` are available.
- **Path Parameters:** `id` (`string`) — Workspace ID.
- **Access / Authentication:** Workspace member (see Section 2 for per-role rules).
- **Request Body:** Full `Workspace` object:

| Name | Type | Required | Validation / Rules | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | 1–100 chars, must match `:id` in URL | Workspace ID |
| `name` | `string` | Yes | `trim`, min 1–200 chars | Workspace name |
| `description` | `string` | Yes | Max 2,000 chars | Workspace description |
| `version` | `integer` | Optional (must match) | Integer matching `version` in DB | Optimistic locking token |
| `people` | `Person[]` | Yes | Min 1, max 500; at least 1 `Administrator`; cannot add new members directly | List of workspace members (`id`, `name`, `email`, `role`, `color`, `title?`) |
| `projects` | `Project[]` | Yes | Max 200; `status`: `Planning`/`Active`/`On Hold`/`Completed`/`Cancelled`; `priority`: `Low`/`Medium`/`High`/`Urgent`; `start?`/`due`: `YYYY-MM-DD` or `""`; `members`: max 500 workspace member IDs | List of projects |
| `tasks` | `Task[]` | Yes | Max 2,000; `status`: `To Do`/`In Progress`/`Review`/`Completed`; `priority`: `Low`/`Medium`/`High`/`Urgent`; `description` max 10,000; `label` max 40; `subtasks` max 200; `comments` max 500 (`body` 1–5,000) | List of tasks |
| `activities` | `Activity[]` | Yes | Max 5,000 (`read: true` is persisted to `activity_reads`) | List of activity logs |
| `invitations` | `Invitation[]` | Yes | Max 500; new invitations must have `status: "Pending"` and email not yet a member; status may only change to `"Revoked"` | List of invitations |

- **Success Response (`200 OK`):** Latest full `Workspace` state with new `version`; if new invitations were created, includes boolean field `emailSent`.
- **Error Response:** `400`, `401`, `403`, `404` (not a workspace member), `409` (`version` conflict or duplicate pending invitation `23505`), `413` (`> 2mb`), `500`.
- **Example `curl`:**
  ```bash
  curl -i -b cookies.txt -X PUT http://localhost:3001/api/workspaces/<WID> \
    -H "Content-Type: application/json" \
    -d @workspace-payload.json
  ```

#### `DELETE /api/workspaces/:id`
- **Description & Business Behavior:** Permanently deletes the workspace (`DELETE FROM workspaces`). Due to `ON DELETE CASCADE` relations in PostgreSQL, all members, projects, tasks, invitations, activities, and attachments within it are also deleted from the database.
- **Path Parameters:** `id` (`string`) — Workspace ID.
- **Access / Authentication:** Workspace `Administrator` only.
- **Success Response (`200 OK`):** `{"ok": true}`
- **Error Response:** `401`, `403`, `404`, `500`.

---

### 5.5 Task File Attachments

*(All attachment endpoints check `taskAccess`: the task must exist, the user must be a workspace member, and if not an `Administrator`, the user must be listed in `project_members` of the task's parent project.)*

#### `GET /api/tasks/:taskId/attachments`
- **Description & Business Behavior:** Retrieves the metadata list of all files attached to a task, ordered by creation time (`created_at ASC`).
- **Path Parameters:** `taskId` (`string`) — Task ID.
- **Access / Authentication:** `Administrator` or project member (`project_members`).
- **Success Response (`200 OK`):**
  ```json
  [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "spesifikasi.pdf",
      "mime": "application/pdf",
      "size": 102400,
      "at": "2026-11-27T07:30:00.000Z"
    }
  ]
  ```
- **Error Response:** `401`, `403` (not a project member), `404` (task not found or not a workspace member), `500`.

#### `POST /api/tasks/:taskId/attachments`
- **Description & Business Behavior:** Uploads a single binary file for a task. The filename is read from the `X-File-Name` header (URI-decoded, `basename` taken up to 200 chars). Extension and binary magic bytes are strictly validated for supported types (`pdf`, `docx`, `xlsx`, `png`, `jpg`/`jpeg`, `zip`). The file is stored on disk at `<FILE_STORAGE_DIR>/<attachment_id>.<ext>` and its metadata is recorded in the `attachments` table.
- **Path Parameters:** `taskId` (`string`) — Task ID.
- **Access / Authentication:** `Administrator` or project member (`project_members`).
- **Custom Request Headers:**

| Header | Required | Validation / Rules | Description |
| :--- | :--- | :--- | :--- |
| `Content-Type` | Yes | Must be `application/octet-stream` | Raw binary body type (`express.raw`) |
| `X-File-Name` | Yes | Filename with extension `pdf`, `docx`, `xlsx`, `png`, `jpg`, `jpeg`, or `zip` (may be URL-encoded) | Original attachment filename |

- **Request Body:** Raw binary bytes of the file (non-empty, max `10mb`). Magic bytes validation:
  - `pdf`: starts with `%PDF-`
  - `png`: starts with `[137, 80, 78, 71, 13, 10, 26, 10]`
  - `jpg` / `jpeg`: starts with `[255, 216]`
  - `docx` / `xlsx` / `zip`: starts with `[80, 75]` (`PK`)
- **Success Response (`201 Created`):**
  ```json
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "spesifikasi.pdf",
    "mime": "application/pdf",
    "size": 102400
  }
  ```
- **Error Response:** `400` (unsupported extension, empty body, or file content does not match extension), `401`, `403`, `404`, `413` (`> 10mb`), `500`.
- **Example `curl`:**
  ```bash
  curl -i -b cookies.txt -X POST http://localhost:3001/api/tasks/<TASK_ID>/attachments \
    -H "Content-Type: application/octet-stream" \
    -H "X-File-Name: spesifikasi.pdf" \
    --data-binary @./spesifikasi.pdf
  ```

#### `GET /api/tasks/:taskId/attachments/:id`
- **Description & Business Behavior:** Downloads the physical task attachment file with its original `Content-Type` and `Content-Disposition: attachment; filename*=UTF-8''...` headers.
- **Path Parameters:** `taskId` (`string`), `id` (`string`) — Task ID and attachment ID.
- **Access / Authentication:** `Administrator` or project member (`project_members`).
- **Success Response (`200 OK`):** Binary file stream.
- **Error Response:** `401`, `403`, `404` (task or attachment not found), `500`.

#### `DELETE /api/tasks/:taskId/attachments/:id`
- **Description & Business Behavior:** Transactionally deletes attachment metadata from PostgreSQL and its physical file from disk (ignoring `ENOENT` if the file on disk was already removed).
- **Path Parameters:** `taskId` (`string`), `id` (`string`).
- **Access / Authentication:** `Administrator`, `Project Manager` on that project, or `Team Member` who was the original uploader (`row.user_id === req.user.id`).
- **Success Response (`200 OK`):** `{"ok": true}`
- **Error Response:** `401`, `403` (`"Only the uploader or a manager can delete an attachment."`), `404`, `500`.

---

## 6. Real-Time / WebSocket / SSE / Webhooks

TaskFlow **does not use** WebSockets, Server-Sent Events (SSE), or Webhooks. Data synchronization between clients is performed via HTTP REST (`GET /api/session` and `PUT /api/workspaces/:id` with optimistic concurrency based on the `version` column).

---

## 7. Rate Limiting, Security & Operational Notes

- **Rate Limiting (`express-rate-limit`):** Applied specifically to the `/api/auth` prefix with a **15-minute** window and a limit of **50 requests** per IP (`standardHeaders: 'draft-8'`, `legacyHeaders: false`). Endpoints outside `/api/auth` are not limited by this middleware.
- **HTTP Security & Origin (`helmet` & `/api` middleware):**
  - `x-powered-by` is disabled and `helmet` is enabled with Content-Security-Policy (`default-src 'self'`, `script-src 'self'`, `img-src 'self' data: blob:`, `connect-src 'self'`).
  - Mutations other than `GET`/`HEAD`/`OPTIONS` with an `Origin` header matching neither `APP_URL` nor `http://${req.headers.host}` are rejected with `403`.
- **Payload & Attachment Size Limits:**
  - Global JSON body: max **2 MB** (`express.json({ limit: '2mb' })`).
  - Binary task attachments: max **10 MB** (`express.raw({ type: 'application/octet-stream', limit: '10mb' })`).
  - Allowed attachment extensions: `pdf`, `docx`, `xlsx`, `png`, `jpg`, `jpeg`, `zip` with magic bytes verification.
- **Collection & Pagination Limits in Workspace State:**
  - `loadWorkspace` limits `activities` to a maximum of **500** latest entries (`ORDER BY a.created_at DESC LIMIT 500`).
  - The `PUT /api/workspaces/:id` Zod schema limits array payload sizes per workspace: `people` (1–500), `projects` (max 200, members per project max 500), `tasks` (max 2,000, `subtasks` max 200, `comments` max 500), `activities` (max 5,000), `invitations` (max 500).
- **Email Service & Storage Directory:**
  - Password reset and workspace invitation emails use the Resend service (`EMAIL_API_KEY` & `EMAIL_FROM`). If not set, invitations are still saved in the database with `emailSent: false` in the `PUT /api/workspaces/:id` response, while `POST /api/auth/forgot` returns `503`.
  - Physical attachments are stored in `FILE_STORAGE_DIR` (default `<root>/.files`, mounted to `/app/.files` in Docker).
