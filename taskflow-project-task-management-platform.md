# Portfolio Project Data — TaskFlow - Project & Task Management Platform

- **Category:** `web-development` (`Web Development`)
- **Accent Color:** `cyan`
- **Target Assets Folder:** `public/images/projects/taskflow_project_task_management/`
- **Required Local Images:** `banner.webp`, `image01.webp` .. `image26.webp`

## TypeScript Data (`ProjectCaseStudy`)

```typescript
{
  "id": "taskflow-project-task-management-platform",
  "code": "PRO-63 // WEB-13",
  "title": "TaskFlow - Project & Task Management Platform",
  "category": "web-development",
  "categoryLabel": "Website",
  "year": "2026",
  "status": "Completed",
  "accentColor": "cyan",
  "repoUrl": "https://github.com/weztcy/TaskFlow-Project-Task-Management-Platform",
  "license": "MIT License",
  "banner": "/images/projects/taskflow_project_task_management/banner.webp",
  "summary": "Full-stack multi-workspace project and task management platform with PostgreSQL, RBAC, optimistic concurrency, Kanban boards, and file attachments.",
  "projectDescription": "TaskFlow is a full-stack multi-workspace project and task management platform built with React, TypeScript, Express, and PostgreSQL. It combines drag-and-drop Kanban boards, role-based access control, versioned state sync, activity tracking, and validated file attachments.",
  "architectureSummary": "React SPA -> Express REST API with Helmet, Origin CSRF & Session Auth -> RBAC Policy Engine -> PostgreSQL ACID Transactions & Disk Storage",
  "techStack": [
    "TypeScript",
    "React",
    "Tailwind CSS",
    "Vite",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Zod",
    "bcryptjs",
    "Helmet",
    "Lucide React",
    "Docker"
  ],
  "telemetryMatrix": {
    "projectType": "Full-Stack Web Platform",
    "targetPlatform": "Web Browser & Docker Container",
    "primaryDomain": "Project & Task Collaboration",
    "architecturePipeline": "React SPA -> Express REST -> PostgreSQL",
    "testingAndAudit": "Passed (RBAC Unit & Integration Suites)",
    "projectStatus": "Completed",
    "projectYear": "2026"
  },
  "projectInfo": {
    "projectType": "Full-Stack Project & Task Management Web App",
    "developmentStatus": "Completed",
    "developmentYear": "2026",
    "platform": "Web Browser & Dockerized Node.js Service",
    "projectCategory": "Web Development"
  },
  "projectBackground": "Modern product and agency teams struggle when tasks, project roadmaps, file deliverables, and member permissions live across disconnected tools. TaskFlow was engineered to unify multi-workspace coordination, strict role boundaries, and real-time progress analytics inside a fast, resilient full-stack application.",
  "problemStatements": [
    {
      "title": "Concurrent Workspace Overwrites",
      "description": "When multiple team members update tasks or project memberships simultaneously, naive client-state saves silently overwrite peer edits and corrupt shared project timelines.",
      "issueCode": "ISSUE_01"
    },
    {
      "title": "Unbounded Role & Project Visibility",
      "description": "Flat task tools either expose sensitive workspace administration and invitation controls to all contributors or leak private project tasks to unassigned team members.",
      "issueCode": "ISSUE_02"
    },
    {
      "title": "Unverified Task File Uploads",
      "description": "Accepting task attachments solely by filename extension exposes storage layers to spoofed payloads, oversized uploads, and unauthorized cross-project file downloads.",
      "issueCode": "ISSUE_03"
    },
    {
      "title": "Fragile Offline & Demo Onboarding",
      "description": "Evaluating or prototyping project workflows often stalls when an application cannot operate seamlessly without an active database server or external email relay.",
      "issueCode": "ISSUE_04"
    }
  ],
  "projectObjectives": [
    {
      "title": "Transactional Optimistic Concurrency",
      "description": "Enforce PostgreSQL row-level locking and monotonic workspace version checks so conflicting updates return HTTP 409 Conflict instead of silently dropping data.",
      "targetTag": "TARGET_01"
    },
    {
      "title": "Granular Three-Tier RBAC Enforcement",
      "description": "Restrict workspace administration, project scoping, task deletion, comment authorship, and attachment removal across Administrator, Project Manager, and Team Member roles.",
      "targetTag": "TARGET_02"
    },
    {
      "title": "Hardened Binary Attachment Pipeline",
      "description": "Validate uploaded file headers via magic-byte inspection up to 10 MB and gate downloads strictly to authenticated project members and administrators.",
      "targetTag": "TARGET_03"
    },
    {
      "title": "Dual Connected & Local Persistence",
      "description": "Support full PostgreSQL persistence in production while automatically falling back to browser localStorage and IndexedDB when deployed in standalone demo mode.",
      "targetTag": "TARGET_04"
    }
  ],
  "coreFeatures": [
    {
      "title": "Multi-Workspace & Portfolio Switching",
      "description": "Users can belong to multiple isolated workspaces, create new workspaces, edit workspace metadata, and switch active contexts seamlessly from the sidebar picker.",
      "badge": "Workspace"
    },
    {
      "title": "Executive Dashboard & SVG Analytics",
      "description": "Displays four live KPI stat cards, a weekly or monthly SVG task activity chart, a conic-gradient status breakdown donut chart, active project cards, and personal upcoming tasks.",
      "badge": "Analytics"
    },
    {
      "title": "Drag-and-Drop Kanban & Paginated Lists",
      "description": "Each project provides a four-column HTML5 drag-and-drop Kanban board alongside a 25-row paginated, searchable, filterable, and sortable task table with CSV export.",
      "badge": "Workflow"
    },
    {
      "title": "Structured Task Detail Modal",
      "description": "Centralizes task metadata, subtask checklists with progress tracking, author-scoped threaded comments, task archiving, activity history, and binary file attachments.",
      "badge": "Collaboration"
    },
    {
      "title": "Team Directory, Invitations & Performance",
      "description": "Tracks member roles, task completion metrics per teammate, and token-based workspace invitations with Pending, Accepted, Expired, and Revoked states.",
      "badge": "Team Ops"
    },
    {
      "title": "Activity Notifications & Read Tracking",
      "description": "Automatically generates audit logs on task mutations and tracks per-user read status in PostgreSQL with one-click navigation to referenced tasks.",
      "badge": "Audit Log"
    }
  ],
  "interfaceShowcase": [
    { "imageUrl": "/images/projects/taskflow_project_task_management/image01.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image02.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image03.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image04.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image05.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image06.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image07.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image08.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image09.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image10.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image11.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image12.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image13.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image14.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image15.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image16.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image17.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image18.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image19.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image20.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image21.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image22.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image23.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image24.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image25.webp" },
    { "imageUrl": "/images/projects/taskflow_project_task_management/image26.webp" }
  ],
  "userFlow": {
    "summary": "Authenticated users land on their role-scoped workspace dashboard, inspect KPI trends, drill into project Kanban boards or task tables, collaborate via subtasks, comments, and validated file attachments, and synchronize updates transactionally back to PostgreSQL.",
    "steps": [
      {
        "step": "01",
        "title": "Authenticate & Resolve Session",
        "description": "Users sign in, register, or accept a workspace invitation token; the backend validates credentials with bcryptjs and issues an HTTP-only tf_session cookie.",
        "actorOrNode": "User / Auth API"
      },
      {
        "step": "02",
        "title": "Load Role-Scoped Workspace",
        "description": "The SPA fetches GET /api/session, receiving only workspaces, project memberships, tasks, activities, and invitations permitted for the user's RBAC role.",
        "actorOrNode": "Express Session Loader"
      },
      {
        "step": "03",
        "title": "Inspect Dashboard & Filter Projects",
        "description": "Users review KPI counters, activity trend charts, and active project cards, or switch to My Tasks and Project views using search, priority, and status filters.",
        "actorOrNode": "React SPA Dashboard"
      },
      {
        "step": "04",
        "title": "Execute Kanban & Task Mutations",
        "description": "Dragging Kanban cards or saving the task modal triggers PUT /api/workspaces/:id with the current workspace version for server-side validation and RBAC checks.",
        "actorOrNode": "Policy Engine & PostgreSQL"
      },
      {
        "step": "05",
        "title": "Attach Deliverables & Audit Activity",
        "description": "Users upload binary task attachments validated by magic bytes while the backend appends immutable activity log entries and updates notification unread counts.",
        "actorOrNode": "Attachment & Activity Service"
      }
    ]
  },
  "systemArchitecture": {
    "summary": "TaskFlow pairs a Vite-compiled React TypeScript frontend with an Express REST backend backed by PostgreSQL and disk attachment storage. Requests traverse Helmet CSP, Origin CSRF checks, rate limiting, and session auth before entering ACID transactions.",
    "layers": [
      {
        "name": "Presentation & Local Fallback Layer",
        "role": "Renders responsive workspace views, SVG analytics, Kanban boards, and accessible modals while supporting localStorage and IndexedDB fallback in standalone mode.",
        "components": ["src/App.tsx", "src/Attachments.tsx", "src/model.ts", "src/styles.css"]
      },
      {
        "name": "API Gateway & Security Middleware Layer",
        "role": "Enforces Helmet CSP headers, mutating-request Origin CSRF verification, auth IP rate limiting, Zod payload validation, and HTTP-only SHA-256 session lookup.",
        "components": ["server/index.mjs", "Zod Schemas", "Helmet & Rate Limiter"]
      },
      {
        "name": "Authorization & Business Policy Layer",
        "role": "Compares pre- and post-mutation workspace snapshots to enforce Administrator, Project Manager, and Team Member boundaries and prevent privilege escalation.",
        "components": ["server/policy.mjs", "authorizeWorkspace", "HttpError"]
      },
      {
        "name": "Persistence & Binary Storage Layer",
        "role": "Executes row-locked ACID transactions in PostgreSQL across relational and JSONB tables and stores magic-byte verified attachments on disk.",
        "components": ["PostgreSQL Pool", "server/schema.sql", "Local File Storage", "Resend Email Client"]
      }
    ]
  },
  "databaseDataFlow": {
    "type": "Database Schema / ERD",
    "summary": "PostgreSQL schema combining strict relational foreign keys and join tables for tenancy and RBAC with JSONB document payloads for extensible project, task, and user profile attributes.",
    "entitiesOrPipelines": [
      {
        "name": "users",
        "type": "Table",
        "fields": ["id", "email", "password_hash", "profile"]
      },
      {
        "name": "sessions",
        "type": "Table",
        "fields": ["token_hash", "user_id", "expires_at"]
      },
      {
        "name": "workspaces",
        "type": "Table",
        "fields": ["id", "name", "description", "version"]
      },
      {
        "name": "workspace_members",
        "type": "Table",
        "fields": ["workspace_id", "user_id", "role"]
      },
      {
        "name": "projects",
        "type": "Table",
        "fields": ["id", "workspace_id", "data"]
      },
      {
        "name": "project_members",
        "type": "Table",
        "fields": ["project_id", "user_id"]
      },
      {
        "name": "tasks",
        "type": "Table",
        "fields": ["id", "project_id", "assignee", "data"]
      },
      {
        "name": "invitations",
        "type": "Table",
        "fields": ["id", "workspace_id", "email", "role", "status", "token_hash", "expires_at"]
      },
      {
        "name": "activities",
        "type": "Table",
        "fields": ["id", "workspace_id", "user_id", "task_id", "text", "created_at"]
      },
      {
        "name": "activity_reads",
        "type": "Table",
        "fields": ["activity_id", "user_id"]
      },
      {
        "name": "reset_tokens",
        "type": "Table",
        "fields": ["token_hash", "user_id", "expires_at"]
      },
      {
        "name": "attachments",
        "type": "Table",
        "fields": ["id", "task_id", "user_id", "name", "mime", "size", "storage_key", "created_at"]
      }
    ]
  },
  "technicalImplementation": [
    {
      "category": "Concurrency",
      "title": "Row-Locked Optimistic Workspace Synchronization",
      "description": "PUT /api/workspaces/:id opens a PostgreSQL transaction, acquires a row lock on the target workspace via SELECT ... FOR UPDATE, compares the submitted version integer against the persisted version, rejects stale writes with HTTP 409, and increments version atomically on commit.",
      "badge": "ACID Sync"
    },
    {
      "category": "Authorization",
      "title": "Diff-Based RBAC Policy Engine",
      "description": "authorizeWorkspace inspects deep equality diffs between pre-update and submitted workspace snapshots to block non-administrators from altering roles, require invitations for new members, keep at least one administrator, and restrict Team Members to assigned task edits and self-authored comments.",
      "badge": "RBAC Guard"
    },
    {
      "category": "Security",
      "title": "Magic-Byte Binary Upload Verification",
      "description": "Attachment uploads stream raw binary bodies up to 10 MB and inspect leading magic bytes for PDF (%PDF-), PNG, JPEG (0xFF 0xD8), and PK-compressed Office/ZIP headers before writing UUID-keyed files to disk and rolling back files on database failure.",
      "badge": "File Security"
    },
    {
      "category": "Authentication",
      "title": "Hashed Session, Invite, and Single-Use Reset Tokens",
      "description": "Raw 64-character hex tokens are never stored in PostgreSQL; only SHA-256 digests are persisted. Password reset deletes the reset token with RETURNING inside a transaction and immediately revokes all active user sessions.",
      "badge": "Token Hygiene"
    },
    {
      "category": "Accessibility & UX",
      "title": "Inert Background Focus Trapping & Dual Storage",
      "description": "Modals and dialogs apply the HTML inert attribute to background shells, trap Tab navigation, and restore focus on close, while Attachments and App transparently switch between Express REST endpoints and IndexedDB/localStorage when VITE_API_URL is unset.",
      "badge": "Resilient UI"
    }
  ],
  "primaryTechSpecs": {
    "programmingLanguage": "TypeScript",
    "framework": "React & Express",
    "database": "PostgreSQL"
  },
  "architectureQuality": {
    "badges": [
      "Role-Based Access",
      "Optimistic Concurrency",
      "Magic-Byte Validation",
      "Session CSRF Hardening"
    ]
  }
}
```
