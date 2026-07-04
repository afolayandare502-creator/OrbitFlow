# OrbitFlow Product Requirements Document

Version: 1.0
Date: June 29, 2026
Owner: OrbitFlow Product Team
Status: Draft for planning and team onboarding

## 1. Executive Summary

OrbitFlow is a workflow command center for teams that need to manage customer threads, operational tasks, team workload, integrations, support activity, and workspace settings in one focused dashboard.

The current product is a high-fidelity frontend prototype built with React and Vite. It already communicates the intended product experience: a compact sidebar, executive dashboard, inbox, tasks, timeline, integrations, team management, support, settings, toast notifications, modals, and a premium splash screen.

The next major goal is to turn the prototype into a production-ready collaborative SaaS application with real authentication, workspace data, persistent tasks, message threads, team members, support tickets, integration state, and analytics.

## 2. Product Vision

OrbitFlow should help teams convert scattered communication into clear, owned, trackable work.
 
The product should answer these questions quickly:

- What needs attention right now?
- Which customer or internal threads are open?
- Which tasks are active, overdue, blocked, or completed?
- Who owns each workflow?
- Which tools are connected and syncing context?
- Where does the team need help or support?

The long-term product direction is an operations layer that sits between communication tools, project tools, and team execution.

## 3. Target Users

### Primary Users

- Team leads managing active work across departments.
- Operations managers coordinating tasks, deadlines, and handoffs.
- Customer success teams handling customer threads and onboarding issues.
- Product and engineering teams turning support context into tasks.

### Secondary Users

- Executives reviewing team workload and delivery health.
- Support agents creating and resolving tickets.
- Backend or integration engineers maintaining tool sync pipelines.
- Workspace admins managing roles, notification rules, and security.

## 4. Current Product State

The app currently includes:

- Dashboard overview with stats, needs-attention tasks, activity feed, active tasks, team workload, and tool connection prompt.
- Inbox page for customer/team conversations, archive, snooze, reply UI, compose modal, filters, and sorting controls.
- Tasks page with local task creation, search, table layout, mobile cards, priorities, statuses, due dates, and assignees.
- Timeline page with milestones, meetings, deadlines, completed events, month navigation, and event creation.
- Integrations page with connected and available integration cards for Slack, Gmail, Notion, Jira, GitHub, Asana, Trello, and Microsoft Teams.
- Team Members page with team search, department filters, invite member modal, status, workload, and task counts.
- Help and Support page with FAQ, docs cards, support tickets, support form, and contact support modal.
- Settings page with profile, notifications, appearance, security, and workspace settings.
- Shared UI: sidebar, dashboard layout, header, cards, modals, toast provider, task table, team workload chart, and splash screen.

Current limitation:

- Most data is hardcoded or stored in local component state.
- There is no backend API, authentication, database, roles/permissions, or real integration sync.
- Form actions mostly simulate behavior with local state and timers.

## 5. Product Goals

### MVP Goals

- Replace mock data with persistent backend data.
- Add workspace authentication and account management.
- Support task CRUD with assignees, status, priority, due dates, and activity history.
- Support inbox threads and messages with archive, snooze, reply, unread counts, and assignment.
- Support team member invitations, roles, and workload tracking.
- Persist workspace settings, profile settings, and notification preferences.
- Provide dashboard metrics based on real data.

### Business Goals

- Create a product foundation that can be demoed to teams as a serious workflow platform.
- Make the product understandable enough for backend, frontend, QA, and design collaborators to contribute.
- Establish a phased roadmap instead of random feature work.
- Prepare the codebase for real SaaS architecture.

## 6. Non-Goals For MVP

- Full billing and subscription management.
- Native mobile apps.
- Complex automation builder.
- AI-generated workflow summaries.
- Enterprise SSO.
- Advanced audit log exports.
- Real-time multiplayer cursors or presence.

These can be considered after the core product is stable.

## 7. Key User Journeys

### Journey 1: Review Work Health

1. User opens OrbitFlow.
2. Splash screen appears once per browser session.
3. Dashboard loads with active tasks, open threads, waiting replies, and converted tasks.
4. User reviews needs-attention work and recent activity.
5. User clicks into a task, inbox thread, or integration based on priority.

### Journey 2: Convert Communication Into Work

1. User opens Inbox.
2. User reviews unread customer or internal thread.
3. User replies, snoozes, archives, or converts thread into a task.
4. Task appears in Tasks and dashboard activity.
5. Assigned team member receives notification.

### Journey 3: Manage Task Execution

1. User opens Tasks.
2. User searches or filters active tasks.
3. User creates a new task with owner, due date, priority, and status.
4. Task updates are persisted and shown in dashboard stats.
5. Activity log records the change.

### Journey 4: Manage Team Capacity

1. User opens Team Members.
2. User reviews active tasks, completed tasks, workload, and status.
3. User filters by department.
4. User invites a new member.
5. Backend sends invite email and creates pending membership.

### Journey 5: Connect Tools

1. User opens Integrations.
2. User connects Slack, Gmail, Notion, Jira, GitHub, or another tool.
3. OAuth flow completes.
4. Integration state is persisted.
5. Events from connected tools begin syncing into OrbitFlow.

## 8. Functional Requirements

### 8.1 Authentication and Workspaces

- Users can sign up, sign in, sign out, and reset password.
- Users belong to one or more workspaces.
- Each workspace has members, roles, settings, integrations, tasks, and threads.
- Routes should be protected after authentication is added.
- Session should persist securely.

Roles:

- Owner: full workspace control, billing in future, security, integrations, members.
- Admin: manage tasks, integrations, members, settings.
- Member: create and update assigned work.
- Viewer: read-only dashboard and reports.

### 8.2 Dashboard

- Show real counts for active tasks, open threads, waiting replies, and task conversions.
- Show needs-attention items based on priority, overdue due dates, unread count, stalled threads, and integration errors.
- Show recent activity across tasks, threads, integrations, uploads, and assignments.
- Show active task list filtered by status and priority.
- Show team workload from assigned active tasks.
- Metrics must update when task/thread data changes.

### 8.3 Inbox

- List conversations by workspace.
- Search conversations by sender, subject, role, preview, and message body.
- Show selected thread with messages.
- Send replies.
- Create new thread.
- Archive thread.
- Snooze thread until a selected date.
- Track unread count per conversation.
- Support attachments in a later phase.
- Convert conversation into a task in a later phase.

### 8.4 Tasks

- Create, read, update, and delete tasks.
- Fields: title, description, assignee, status, priority, due date, source thread, source integration, tags, created by, updated by.
- Support statuses: Not Started, In Progress, Blocked, Completed, Archived.
- Support priorities: Low, Medium, High, Urgent.
- Search tasks.
- Filter by owner, status, priority, due date, source, and workspace.
- Record task activity history.

### 8.5 Timeline

- Display milestones, meetings, deadlines, and completed work.
- Add event.
- Navigate by month.
- Link events to tasks, threads, or integrations.
- Show upcoming meetings and task deadlines.
- Use real date storage instead of display-only strings.

### 8.6 Integrations

- Show connected and available integrations.
- Persist connection state.
- Support OAuth for Slack, Gmail, Notion, Jira, GitHub, Asana, Trello, and Microsoft Teams over time.
- Store integration tokens securely.
- Track sync status, last sync time, errors, and event counts.
- Backend should expose integration connection, callback, disconnect, and sync status endpoints.

### 8.7 Team Members

- List workspace members.
- Search members by name, role, title, and department.
- Filter members by department.
- Invite member by email.
- Track member status, active tasks, completed tasks, and workload.
- Support role changes and removal in admin flow.

### 8.8 Support

- Show support overview stats.
- Show FAQ and documentation entries.
- Submit support ticket.
- Track ticket status, priority, created date, owner, and message history.
- Admins can resolve or update ticket priority in later phase.

### 8.9 Settings

- Persist profile settings: name, email, job title, avatar.
- Persist workspace settings: team name, workspace URL, timezone, default project settings.
- Persist notification settings: email, Slack, push, due date reminders.
- Manage security settings: password, two-factor auth, active sessions.
- Appearance mode should be stored per user.

## 9. Data Model Draft

### User

- id
- name
- email
- avatar_url
- job_title
- created_at
- updated_at

### Workspace

- id
- name
- slug
- timezone
- default_project_visibility
- created_at
- updated_at

### WorkspaceMember

- id
- workspace_id
- user_id
- role
- department
- status
- invited_by
- invited_at
- joined_at

### Task

- id
- workspace_id
- title
- description
- status
- priority
- due_date
- assignee_id
- source_thread_id
- source_integration_id
- created_by
- created_at
- updated_at
- archived_at

### TaskActivity

- id
- workspace_id
- task_id
- actor_id
- action
- metadata_json
- created_at

### Thread

- id
- workspace_id
- subject
- status
- source
- sender_name
- sender_email
- assigned_to
- unread_count
- snoozed_until
- archived_at
- created_at
- updated_at

### Message

- id
- thread_id
- sender_user_id
- sender_name
- sender_email
- body
- direction
- sent_at
- created_at

### IntegrationConnection

- id
- workspace_id
- provider
- status
- access_token_encrypted
- refresh_token_encrypted
- scopes
- last_sync_at
- last_error
- created_at
- updated_at

### SupportTicket

- id
- workspace_id
- requester_id
- subject
- message
- status
- priority
- assigned_to
- created_at
- updated_at

### NotificationPreference

- id
- user_id
- workspace_id
- email_enabled
- slack_enabled
- push_enabled
- due_date_reminders_enabled
- created_at
- updated_at

## 10. API Contract Draft

### Auth

- POST /api/auth/signup
- POST /api/auth/login
- POST /api/auth/logout
- POST /api/auth/forgot-password
- GET /api/me

### Workspaces

- GET /api/workspaces
- POST /api/workspaces
- GET /api/workspaces/:workspaceId
- PATCH /api/workspaces/:workspaceId

### Dashboard

- GET /api/workspaces/:workspaceId/dashboard/summary
- GET /api/workspaces/:workspaceId/dashboard/activity
- GET /api/workspaces/:workspaceId/dashboard/needs-attention
- GET /api/workspaces/:workspaceId/dashboard/workload

### Threads and Messages

- GET /api/workspaces/:workspaceId/threads
- POST /api/workspaces/:workspaceId/threads
- GET /api/workspaces/:workspaceId/threads/:threadId
- PATCH /api/workspaces/:workspaceId/threads/:threadId
- POST /api/workspaces/:workspaceId/threads/:threadId/messages
- POST /api/workspaces/:workspaceId/threads/:threadId/archive
- POST /api/workspaces/:workspaceId/threads/:threadId/snooze

### Tasks

- GET /api/workspaces/:workspaceId/tasks
- POST /api/workspaces/:workspaceId/tasks
- GET /api/workspaces/:workspaceId/tasks/:taskId
- PATCH /api/workspaces/:workspaceId/tasks/:taskId
- DELETE /api/workspaces/:workspaceId/tasks/:taskId
- GET /api/workspaces/:workspaceId/tasks/:taskId/activity

### Team Members

- GET /api/workspaces/:workspaceId/members
- POST /api/workspaces/:workspaceId/members/invite
- PATCH /api/workspaces/:workspaceId/members/:memberId
- DELETE /api/workspaces/:workspaceId/members/:memberId

### Timeline

- GET /api/workspaces/:workspaceId/events
- POST /api/workspaces/:workspaceId/events
- PATCH /api/workspaces/:workspaceId/events/:eventId
- DELETE /api/workspaces/:workspaceId/events/:eventId

### Integrations

- GET /api/workspaces/:workspaceId/integrations
- POST /api/workspaces/:workspaceId/integrations/:provider/connect
- GET /api/integrations/:provider/callback
- POST /api/workspaces/:workspaceId/integrations/:provider/disconnect
- GET /api/workspaces/:workspaceId/integrations/:provider/status
- POST /api/workspaces/:workspaceId/integrations/:provider/sync

### Support

- GET /api/workspaces/:workspaceId/support/tickets
- POST /api/workspaces/:workspaceId/support/tickets
- PATCH /api/workspaces/:workspaceId/support/tickets/:ticketId
- GET /api/workspaces/:workspaceId/support/faqs

### Settings

- PATCH /api/me/profile
- PATCH /api/workspaces/:workspaceId/settings
- PATCH /api/workspaces/:workspaceId/notification-preferences
- GET /api/workspaces/:workspaceId/security/sessions

## 11. Backend Requirements

The backend should provide:

- Auth with secure password hashing and session/JWT handling.
- PostgreSQL or another relational database for core workspace data.
- Row-level workspace authorization checks.
- API validation for every mutation.
- Centralized error response format.
- Pagination for list endpoints.
- Search/filter support for tasks, threads, members, integrations, events, and tickets.
- Activity logging for important changes.
- Secure token encryption for integrations.
- Background job queue for integration sync.
- Rate limits for auth and write-heavy endpoints.
- Basic observability: request logs, error logs, job logs.

Recommended stack options:

- Node.js with Express/Fastify/NestJS plus PostgreSQL and Prisma.
- Supabase if speed matters more than custom backend control.
- Next.js API routes are possible, but the current app is Vite, so a separate API service may be cleaner.

## 12. Frontend Requirements

Frontend should:

- Keep the existing polished UI and layout structure.
- Replace local arrays and component state with API-backed data hooks.
- Add loading, empty, success, and error states to every page.
- Add optimistic updates where safe: task status, archive, snooze, notification toggles.
- Add protected-route handling after auth exists.
- Add shared API client.
- Normalize date formatting.
- Preserve responsiveness and compact dashboard design.
- Keep global style changes minimal and intentional.

## 13. Phase Plan

### Phase 0: Product Alignment

Goal: Make the team understand the product.

Tasks:

- Finalize this PRD.
- Confirm MVP scope.
- Confirm backend stack.
- Confirm database provider.
- Confirm authentication approach.
- Create issue tracker labels and milestone structure.

Exit criteria:

- Everyone understands what OrbitFlow is and what the MVP is.

### Phase 1: Backend Foundation

Goal: Build the real data layer.

Tasks:

- Create backend service.
- Add database schema and migrations.
- Add auth.
- Add workspace and membership tables.
- Add seed data matching the current UI prototype.
- Add API response standards.

Exit criteria:

- Frontend can login and fetch real workspace/user data.

### Phase 2: Dashboard and Tasks

Goal: Make the core work tracking real.

Tasks:

- Implement task CRUD API.
- Implement task activity log.
- Connect Tasks page to backend.
- Connect dashboard stats to backend.
- Connect team workload to backend.
- Add loading and error states.

Exit criteria:

- Creating/updating tasks changes dashboard metrics.

### Phase 3: Inbox and Threads

Goal: Make communication workflows persistent.

Tasks:

- Implement thread/message APIs.
- Persist archive and snooze.
- Persist unread count.
- Connect Inbox page to backend.
- Add create thread and reply functionality.
- Add conversion from thread to task.

Exit criteria:

- Inbox can support real workflows without local mock state.

### Phase 4: Team, Timeline, Settings, Support

Goal: Complete MVP workspace operations.

Tasks:

- Implement member invite flow.
- Persist team filters and member data.
- Implement timeline event CRUD.
- Persist support tickets.
- Persist profile, workspace, notification, appearance, and security settings.

Exit criteria:

- Every current page is backed by real data.

### Phase 5: Integrations

Goal: Connect external systems.

Tasks:

- Implement OAuth provider flow for first integration.
- Recommended first provider: Slack or Gmail.
- Store encrypted tokens.
- Track connection status and sync health.
- Create background sync jobs.
- Surface integration events in activity feed.

Exit criteria:

- One real provider can connect, sync, and create activity in OrbitFlow.

### Phase 6: QA, Performance, and Release

Goal: Prepare for demo or beta.

Tasks:

- Add smoke tests for main routes.
- Add API tests for auth, tasks, threads, and members.
- Add seed/demo workspace.
- Add error boundary.
- Add production environment variables.
- Run accessibility and responsive checks.
- Prepare deployment docs.

Exit criteria:

- App is stable enough for external demo users.

## 14. Suggested Team Ownership

### Product Owner

- Own PRD, roadmap, scope decisions, acceptance criteria, and tradeoffs.

### Frontend Developer

- Own React app, UI states, API integration, responsive QA, and frontend polish.

### Backend Developer

- Own API, auth, database, workspace access control, jobs, integrations, and deployment.

### Designer

- Own design system consistency, empty states, loading states, and interaction polish.

### QA Engineer

- Own test plans, regression testing, bug reporting, and release signoff.

## 15. Developer Onboarding Walkthrough

### Current Repo

- App framework: React + Vite.
- Styling: Tailwind CSS utility classes.
- Icons: react-icons.
- Routing: simple pathname map in App.jsx.
- Layout: DashboardLayout wraps all app pages.
- Sidebar: src/components/Sidebar/Sidebar.jsx.
- Splash screen: src/components/SplashScreen/SplashScreen.jsx.
- Main pages: Dashboard, Inbox, Tasks, Timeline, Integrations, Team Members, Support, Settings.
- Shared UI: Modal, ToastProvider, DashboardCard, StatCard, TaskCard, TaskTable, TeamWorkload.

### Local Commands

- npm install
- npm run dev
- npm run lint
- npm run build

### Development Rules

- Do not change dashboard spacing casually.
- Do not change sidebar sizing casually.
- Keep shared layout changes intentional.
- Prefer page-local changes unless a component is clearly shared.
- Add loading/error/empty states when replacing mock data with API data.
- Keep API response shapes documented.

## 16. Success Metrics

### Product Metrics

- Time to identify top priority work.
- Number of tasks created from threads.
- Number of active integrations connected.
- Percentage of tasks with owners and due dates.
- Average response time to waiting threads.
- Task completion rate by workspace.

### Engineering Metrics

- API uptime.
- Error rate.
- Average endpoint latency.
- Background sync success rate.
- Test coverage for core workflows.
- Number of unresolved priority bugs before release.

## 17. Risks and Mitigations

### Risk: Scope gets too broad.

Mitigation:

- Keep MVP focused on auth, workspaces, tasks, threads, team, settings, and one real integration.

### Risk: Integration work slows the whole product.

Mitigation:

- Build integration architecture in Phase 5 after core workflow data is stable.
- Start with one provider.

### Risk: Frontend and backend data shapes drift.

Mitigation:

- Define API contracts before implementation.
- Use shared OpenAPI or typed schema later.

### Risk: Dashboard metrics become inaccurate.

Mitigation:

- Derive metrics from source-of-truth task/thread records.
- Add backend tests around summary endpoints.

### Risk: Roles and permissions are added too late.

Mitigation:

- Add workspace membership and role model during backend foundation.

## 18. MVP Acceptance Criteria

The MVP is ready when:

- A user can log in.
- A user can access a workspace.
- Tasks are persisted and visible across reloads.
- Threads and messages are persisted.
- Dashboard metrics reflect task/thread data.
- Team members can be invited and assigned work.
- Settings persist per user/workspace.
- At least one integration has real connect/disconnect status.
- Support tickets can be submitted and persisted.
- App passes lint and production build.
- Main pages have loading, empty, error, and success states.

## 19. Open Questions

- Which backend stack should be used?
- Should authentication be custom, Supabase, Clerk, Auth0, or another provider?
- Which integration should be implemented first: Slack, Gmail, Jira, or GitHub?
- Should OrbitFlow support multiple workspaces per user in MVP?
- Should inbox threads originate from email only, or also Slack/messages?
- Should task conversion from thread be part of Phase 3 or Phase 5?
- What deployment target should the team use?

## 20. Immediate Next Steps

1. Review and approve MVP scope.
2. Pick backend stack and database.
3. Create backend repository or service folder.
4. Create database schema from the draft data model.
5. Implement auth and workspace membership.
6. Seed data to match current frontend demo.
7. Connect Tasks page to real API first.
8. Connect Dashboard metrics to task/thread API.
9. Connect Inbox persistence.
10. Add integration architecture after core workflows are stable.

## 21. Recommended First Sprint

Sprint goal:

Establish a production foundation without changing the current UI direction.

Deliverables:

- Backend project initialized.
- Database connected.
- Auth working.
- Workspace and member model created.
- Task model and CRUD endpoints implemented.
- Frontend API client added.
- Tasks page reads/writes real tasks.
- Dashboard active task count reads real task data.

Definition of done:

- User can log in and create a task.
- Task remains after refresh.
- Dashboard stat updates from backend data.
- Lint and build pass.

