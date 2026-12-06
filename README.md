# StudyPro — A Responsive Student Task Management Website

[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-yellow)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-cyan)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-green)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

StudyPro is a MERN stack (MongoDB, Express, React, Node.js) web application that helps students organize, track, and complete academic assignments. The frontend is built with React 19 and Vite, styled with Tailwind CSS 4, and the backend is a Node.js / Express 5 API backed by MongoDB via Mongoose.

This repository contains both the client and server in a single project:

- `client/` — React + Vite frontend
- `server/` — Express + Node.js backend with MongoDB models

A minimal README already exists in this repository. The document below is the full project documentation suitable for a university software engineering project submission.

---

## 1. Project Overview

### 1.1 Introduction

StudyPro — A Responsive Student Task Management Website is a full-stack web application that enables students to manage their academic tasks and assignments in one centralized place. Users can register, log in, create tasks with subjects, deadlines, priorities, and statuses, track completion progress through a dashboard and charts, view tasks on a monthly calendar, and manage their profile. The application enforces user-specific data isolation so that each student sees only their own tasks.

### 1.2 Project background

StudyPro was developed as a responsive student task management website. The frontend uses React.js with Vite as the build tool and Tailwind CSS for styling. The backend uses Node.js with Express.js and MongoDB as the database, connected through Mongoose. Authentication is handled with JSON Web Tokens (JWT) stored in HTTP-only cookies, and passwords are hashed with bcryptjs.

### 1.3 Problem statement

Students commonly manage assignments across multiple subjects using disconnected tools such as paper planners, spreadsheets, messaging apps, or memory. This leads to missed deadlines, duplicated effort, and a lack of visibility into overall academic workload and completion progress. There is a need for a single, accessible platform where students can create, prioritize, schedule, and track tasks specific to their coursework.

### 1.4 Project objectives

- Provide user registration and authentication with secure password storage.
- Enable creation, editing, deletion, and completion tracking of academic tasks.
- Allow filtering, searching, and sorting of tasks by subject, status, and priority.
- Present deadline-aware task views through a dashboard and monthly calendar.
- Visualize completion progress and subject/priority workload using charts.
- Allow users to update their profile and change their password.
- Ensure each authenticated user can access only their own data.
- Deliver a responsive interface that works on desktop and mobile devices.

### 1.5 Target audience

- School, college, and university students managing multiple courses and assignments.
- Learners who want a centralized view of deadlines, task status, and academic progress.
- Users who need role-scoped data access in a simple task management tool.

### 1.6 Project scope

**In scope:**
- User registration, login, logout, and session management.
- Task CRUD (create, read, update, delete) with subject, due date, due time, priority, and status.
- Task filtering by subject, status, and priority; text search; deadline and priority sorting.
- Dashboard statistics (total, completed, pending, in-progress, overdue, due today, upcoming, recent).
- Monthly calendar view of tasks by due date.
- Progress tracking with completion percentage, subject progress bar chart, and priority workload bar chart.
- Profile management (name, email) and password change.
- Protected client-side routes and server-side authentication middleware.
- Responsive UI with a collapsible sidebar and mobile navigation.

**Out of scope:**
- Email notifications or reminders.
- Calendar synchronization with external services (Google Calendar, Outlook, etc.).
- Collaborative or shared task features.
- AI-assisted task prioritization.
- File attachments or image uploads for tasks.
- Computer vision or image-processing functionality.

---

## 2. Background and Problem Analysis

### 2.1 Challenges students face when managing assignments

Students typically handle multiple subjects simultaneously, each with its own assignment deadlines, reading lists, lab reports, and projects. Common difficulties include:

- Forgetting upcoming or overdue deadlines.
- Difficulty comparing workload across subjects.
- No single source of truth for task status (pending, in progress, completed).
- Difficulty identifying high-priority tasks at a glance.
- Lack of visual progress tracking over time.

### 2.2 Traditional task management limitations

Generic to-do list applications often lack academic-specific fields such as subject, due time, and status categories like "In Progress." Paper-based planners cannot filter, search, or compute completion percentages automatically. Spreadsheets require manual maintenance and do not provide authentication, data persistence, or responsive access across devices.

### 2.3 Importance of centralized academic task management

A centralized platform consolidates all academic tasks in one authenticated, persistent location. It enables deadline-driven sorting, subject-based grouping, status-based filtering, and automated progress computation. This reduces cognitive load and helps students focus on completing work rather than tracking it.

### 2.4 How StudyPro addresses these problems

StudyPro provides a dedicated task entity with `title`, `description`, `subject`, `dueDate`, `dueTime`, `priority`, and `status`. Tasks are scoped to the authenticated user via a `user` ObjectId reference. The dashboard aggregates overdue, due-today, and upcoming tasks. The calendar renders tasks by due date. The progress page computes completion percentages and renders subject and priority charts. All task routes require authentication, and queries always filter by `user: req.userId`, enforcing data isolation.

---

## 3. Methodology

### 3.1 Software development methodology

The project follows a full-stack web development workflow: requirement analysis, system planning, frontend development, backend development, database integration, testing and debugging, and application integration. It is structured as a client–server application with a REST API boundary.

### 3.2 Requirement analysis

Requirements were derived from the problem statement: user accounts, secure authentication, task lifecycle management, deadline and priority tracking, progress visualization, profile management, and responsive layout. Non-functional requirements include data isolation between users, protected routes, input validation, and environment-based configuration.

### 3.3 System planning

The system is planned as two deployable units:

- **Client (React/Vite/Tailwind):** handles UI, routing, state via React Context, and API calls through Axios.
- **Server (Express/Node/Mongoose):** handles authentication, authorization, task CRUD, dashboard aggregation, progress aggregation, and profile/password updates.
- **Database (MongoDB):** stores `users` and `tasks` collections with Mongoose schemas.

### 3.4 Frontend development

The frontend is implemented in `client/src` using React 19, React Router DOM 7 for routing, Tailwind CSS 4 for styling, Lucide React for icons, Recharts for charts, and Axios for HTTP requests. State is managed through two context providers:

- `AuthContext` — user session, login, register, logout, profile update, password change.
- `TaskContext` — task list, loading state, add/update/delete/toggle task, and refresh.

Pages are organized under `client/src/pages`:

- `public/Landing` — marketing landing page.
- `auth/Login`, `auth/Register` — authentication forms.
- `app/Dashboard`, `app/Tasks`, `app/Calendar`, `app/Progress`, `app/Profile` — authenticated application pages.

### 3.5 Backend development

The backend is implemented in `server/` using Express 5. The entry point is `server.js`, which connects to MongoDB and starts the HTTP server. `app.js` configures middleware (Helmet, CORS, cookie-parser, JSON body parsing, rate limiting on auth routes) and mounts route modules:

- `/api/auth` — register, login, logout, me.
- `/api/users` — profile update, change password.
- `/api/tasks` — task list, create, read one, update, delete.
- `/api/dashboard` — stats, upcoming, recent.
- `/api/progress` — summary.
- `/api/health` — health check.

Controllers contain the business logic, and Mongoose models define the data schemas. An error-handling middleware catches thrown errors and returns JSON responses.

### 3.6 Database integration

MongoDB is connected via Mongoose in `server/config/database.js`. Two models are defined:

- `User` — name, email (unique, lowercase), password (hashed, not selected by default), timestamps.
- `Task` — user reference (ObjectId, indexed), title, description, subject, dueDate, dueTime, priority enum, status enum, timestamps.

The `user` field on Task is indexed to support efficient user-specific queries.

### 3.7 Testing and debugging

No automated test suite (unit, integration, or API tests) is present in the repository. Validation occurs through runtime error handling in Express controllers and Mongoose schema validation. Frontend form validation is implemented inline in `Login.jsx`, `Register.jsx`, and `Tasks.jsx`. Debugging is performed through console output and browser developer tools.

### 3.8 Application integration

Frontend and server integrate through Axios with `withCredentials: true`, targeting `http://localhost:5000/api` by default (overridable via `VITE_API_URL`). The server sets an HTTP-only `token` cookie on login/register, and the client sends cookies cross-origin with `credentials: true`. Protected client routes use `ProtectedRoute`, which redirects unauthenticated users to `/login`. Protected server routes use `auth` middleware, which verifies the JWT cookie and sets `req.userId`.

---

## 4. System Architecture

### 4.1 MERN stack architecture

```
Client (React/Vite/Tailwind)  <-- HTTPS/HTTP -->  Server (Node/Express)  <-- Mongoose -->  MongoDB
```

The client runs in the browser on port 5173 by default. The server runs on port 5000 by default. MongoDB runs locally on port 27017 or via a remote connection URI.

### 4.2 React component architecture

```
AuthProvider (session state)
└── TaskProvider (task state)
    └── App (router)
        ├── PublicLayout (Landing, Login, Register)
        └── ProtectedRoute → AppLayout (Dashboard, Tasks, Calendar, Progress, Profile)
```

State is lifted into React Context providers so that any page can access the current user and task list without prop drilling.

### 4.3 Express backend architecture

```
app.js (middleware + routes)
├── routes/auth.routes.js → auth.controller.js → User model
├── routes/user.routes.js → user.controller.js → User model
├── routes/task.routes.js → task.controller.js → Task model
├── routes/dashboard.routes.js → dashboard.controller.js → Task model
├── routes/progress.routes.js → progress.controller.js → Task model
└── middleware/error.middleware.js (global error handler)
```

### 4.4 MongoDB database architecture

Two collections are used:

- `users` — one document per registered user.
- `tasks` — one document per task, each referencing its owner via `user: ObjectId`.

### 4.5 Client-server communication

Communication is RESTful over JSON. Axios is configured with `baseURL: http://localhost:5000/api` and `withCredentials: true` so that the HTTP-only session cookie is sent with every request. CORS is configured on the server to allow the client origin with credentials enabled.

### 4.6 REST API workflow

1. Client sends a request (with credentials) to an API endpoint.
2. Express applies middleware (CORS, helmet, rate limiting on auth).
3. Route matches a controller; protected routes run `auth` middleware first.
4. Controller reads/writes MongoDB via Mongoose and returns JSON.
5. Global error middleware converts thrown errors to JSON error responses.

### 4.7 Mermaid architecture diagram

```mermaid
graph TB
    subgraph Client [Client — React + Vite + Tailwind]
        Browser[Browser / User]
        Landing[Landing Page]
        Login[Login Page]
        Register[Register Page]
        Dashboard[Dashboard Page]
        Tasks[Tasks Page]
        Calendar[Calendar Page]
        Progress[Progress Page]
        Profile[Profile Page]
        AuthContext[Auth Context — session]
        TaskContext[Task Context — task list]
        Api[Axios API client — withCredentials]
    end

    subgraph Server [Server — Node.js + Express 5]
        ServerJS[server.js — entry point]
        AppJS[app.js — middleware & routes]
        AuthMW[auth middleware — JWT verify]
        ErrorMW[error middleware — JSON responses]
    end

    subgraph Routes [API Routes]
        AuthR[POST/GET /api/auth]
        UserR[PUT /api/users]
        TaskR[GET/POST/PUT/DELETE /api/tasks]
        DashR[GET /api/dashboard]
        ProgR[GET /api/progress]
    end

    subgraph Controllers [Controllers]
        AuthC[auth.controller]
        UserC[user.controller]
        TaskC[task.controller]
        DashC[dashboard.controller]
        ProgC[progress.controller]
    end

    subgraph Models [Mongoose Models]
        UserM[User model]
        TaskM[Task model]
    end

    subgraph DB [(MongoDB)]
        Users[(users collection)]
        Tasks[(tasks collection)]
    end

    Browser --> Landing
    Browser --> Login
    Browser --> Register
    Browser --> Dashboard
    Browser --> Tasks
    Browser --> Calendar
    Browser --> Progress
    Browser --> Profile

    Landing --> Api
    Login --> Api
    Register --> Api
    Dashboard --> Api
    Tasks --> Api
    Calendar --> Api
    Progress --> Api
    Profile --> Api

    Api --> AppJS
    AppJS --> AuthMW
    AppJS --> ErrorMW
    AuthMW --> AuthR
    AppJS --> UserR
    AppJS --> TaskR
    AppJS --> DashR
    AppJS --> ProgR

    AuthR --> AuthC
    UserR --> UserC
    TaskR --> TaskC
    DashR --> DashC
    ProgR --> ProgC

    AuthC --> UserM
    UserC --> UserM
    TaskC --> TaskM
    DashC --> TaskM
    ProgC --> TaskM

    UserM --> Users
    TaskM --> Tasks
```

---

## 5. Technology Stack

### 5.1 Detailed technology comparison table

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Frontend framework | React | 19.3.1 | UI component library |
| Build tool / dev server | Vite | 8.3.4 | Bundling, HMR, production build |
| Styling | Tailwind CSS | 4.3.3 | Utility-first CSS |
| Routing | React Router DOM | 7.18.4 | Client-side routing |
| HTTP client | Axios | 1.20.0 | API requests with credentials |
| Icons | Lucide React | 1.61.0 | SVG icon components |
| Charts | Recharts | 3.10.1 | Data visualization (pie, bar) |
| Backend runtime | Node.js | — | Server-side JavaScript |
| Backend framework | Express | 5.3.0 | REST API server |
| Database / ODM | MongoDB / Mongoose | 9.11.4 | Document database + ODM |
| Password hashing | bcryptjs | 3.0.3 | Secure password storage |
| Authentication | jsonwebtoken | 9.0.3 | JWT sign/verify |
| Cookie handling | cookie-parser | 1.4.7 | Parse HTTP-only cookies |
| CORS | cors | 2.8.6 | Cross-origin requests |
| Security headers | helmet | 8.3.0 | HTTP security headers |
| Rate limiting | express-rate-limit | 8.7.1 | Auth route throttling |
| Validation | express-validator | 7.3.2 | Request validation library (installed) |
| Config | dotenv | 18.0.9 | Environment variables |
| Linting | oxlint | 1.88.0 | Frontend linting |

### 5.2 Purpose of each technology

- **React** — builds the reactive user interface with functional components and hooks.
- **Vite** — provides fast development server with HMR and an optimized production build.
- **Tailwind CSS** — styles components using utility classes; configured in `index.css` via `@import "tailwindcss"`.
- **React Router DOM** — manages client-side routes and protected route guards.
- **Axios** — sends authenticated API requests; configured with `withCredentials: true` for cookie-based auth.
- **Lucide React** — provides consistent SVG icons throughout the UI.
- **Recharts** — renders pie and bar charts on the Progress page.
- **Express** — handles HTTP routing, middleware, and controller dispatch on the server.
- **Mongoose** — defines schemas and performs CRUD operations on MongoDB.
- **bcryptjs** — hashes user passwords before storage and compares during login.
- **jsonwebtoken** — issues signed JWTs containing the user ID; verified on protected routes.
- **cookie-parser** — reads the `token` cookie sent by the browser.
- **cors** — permits cross-origin requests from the client with credentials.
- **helmet** — sets secure HTTP headers.
- **express-rate-limit** — throttles authentication routes to 100 requests per 15-minute window.
- **dotenv** — loads environment variables from `.env` in development.
- **oxlint** — lints the frontend source code.

### 5.3 Reasons for selection

The MERN stack was selected because it enables a single language (JavaScript) across the full stack, rapid development with React's component model, a schema-flexible document store (MongoDB) suitable for task data, and straightforward JWT-based stateless authentication. Vite and Tailwind CSS provide a modern, performant frontend toolchain.

### 5.4 Actual libraries and dependencies

All dependencies are listed in `client/package.json` and `server/package.json` and were inspected directly. No additional packages beyond those listed are used.

---

## 6. Features and Functionalities

Only features present in the inspected source code are documented below.

### 6.1 User registration and login

**Files:** `client/src/pages/auth/Register.jsx`, `client/src/pages/auth/Login.jsx`, `server/controllers/auth.controller.js`, `server/routes/auth.routes.js`

- **Registration:** User submits name, email, and password. Client-side validation requires all fields, a valid email format, a password of at least 6 characters, and matching confirmation. The server checks for duplicate email, hashes the password with bcryptjs (salt rounds 10), creates the user, issues a JWT valid for 7 days, and sets it in an HTTP-only cookie. Returns `201` with the safe user object.
- **Login:** User submits email and password. The server looks up the user, compares the password with bcrypt, issues a JWT, sets the HTTP-only cookie, and returns the user object. Invalid credentials return `401`.
- **Logout:** Clears the `token` cookie and returns `{ message: 'Logged out' }`.
- **Session check:** `GET /auth/me` verifies the JWT cookie and returns the current user.

### 6.2 Dashboard

**Files:** `client/src/pages/app/Dashboard.jsx`, `server/controllers/dashboard.controller.js`, `server/routes/dashboard.routes.js`

Displays welcome message, statistic cards (total tasks, completed, pending, overdue), today's tasks, upcoming deadlines (next 5), and quick links to add/view tasks or open the calendar. Data is computed client-side from the TaskContext task list; the server also provides `/dashboard/stats`, `/dashboard/upcoming`, and `/dashboard/recent` endpoints.

### 6.3 Task creation, editing and deletion

**Files:** `client/src/pages/app/Tasks.jsx`, `server/controllers/task.controller.js`, `server/routes/task.routes.js`

- **Create:** Open a "New Task" modal, enter title, description, subject, due date, due time, priority, and status. Title and due date are required. Submits `POST /api/tasks`.
- **Edit:** Click the edit icon on a task row to open the "Edit Task" modal pre-filled with the task's data. Submits `PUT /api/tasks/:id`.
- **Delete:** Click the trash icon, confirm in a modal, then submits `DELETE /api/tasks/:id`.
- All task mutations are scoped to the authenticated user via `user: req.userId` in the query filter.

### 6.4 Task completion

**File:** `client/src/pages/app/Tasks.jsx` (`toggleComplete`)

Clicking the check icon on a task row toggles its status between `Completed` and `Pending` via `PUT /api/tasks/:id` with `{ status: newStatus }`. Completed tasks are styled with a green badge; pending/in-progress tasks with an amber badge.

### 6.5 Deadline management

Each task has `dueDate` (required) and `dueTime` (optional). The dashboard highlights tasks due today and overdue tasks (due date before today and not completed). The calendar renders tasks on their due date. Overdue uncompleted tasks are colored red on the calendar.

### 6.6 Priority management

Tasks have a `priority` field with enum `['Low', 'Medium', 'High']`, defaulting to `Medium`. The Tasks page includes a priority filter dropdown and a priority-based sort option. The Progress page renders a priority workload bar chart. Priority is displayed as a colored chip on task rows.

### 6.7 Calendar

**File:** `client/src/pages/app/Calendar.jsx`

A monthly grid calendar navigable with left/right arrows. Each day cell shows tasks due on that date. Clicking a task opens a detail modal with title, description, subject, due date/time, priority, and status. Today's date is highlighted.

### 6.8 Progress tracking

**Files:** `client/src/pages/app/Progress.jsx`, `server/controllers/progress.controller.js`, `server/routes/progress.routes.js`

The Progress page shows completion percentage, completed/pending/overdue counts, a completion split pie chart, a subject progress bar chart, and a priority workload bar chart. The server provides `GET /api/progress/summary` returning identical aggregates.

### 6.9 Profile management

**Files:** `client/src/pages/app/Profile.jsx`, `server/controllers/user.controller.js`, `server/routes/user.routes.js`

Users can update their name and email (`PUT /users/profile`) and change their password (`PUT /users/change-password`, requiring current password and a new password of at least 6 characters). The Profile page renders both forms and a logout button.

### 6.10 Responsive interface

The UI uses Tailwind CSS responsive prefixes (`sm:`, `md:`, `lg:`). The AppLayout sidebar is hidden on mobile (`hidden md:block`) and replaced by a hamburger menu that opens a fixed overlay sidebar. The PublicLayout navigation collapses on mobile. Tables wrap in `overflow-x-auto` containers. Grid layouts adapt from 4 columns to 2 or 1 based on screen width.

---

## 7. Database Design

### 7.1 MongoDB collections

| Collection | Description |
|------------|-------------|
| `users` | Registered user accounts |
| `tasks` | Academic tasks owned by a user |

### 7.2 Schema structure

**User** (`server/models/User.js`):

```js
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
}, { timestamps: true });
```

- `name` — required, trimmed string.
- `email` — required, unique, lowercased, trimmed string (case-insensitive uniqueness via lowercase).
- `password` — required string, excluded from query results by default (`select: false`).
- `timestamps` — adds `createdAt` and `updatedAt`.

Instance methods:
- `comparePassword(pw)` — compares a plaintext password against the stored hash.
- `toSafe()` — returns `{ id, name, email, createdAt }` without the password.

Middleware:
- `pre('save')` — hashes the password with bcryptjs (10 rounds) if modified.

**Task** (`server/models/Task.js`):

```js
const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  subject: { type: String, default: '' },
  dueDate: { type: String, required: true },
  dueTime: { type: String, default: '' },
  priority: { type: String, enum: ['Low','Medium','High'], default: 'Medium' },
  status: { type: String, enum: ['Pending','In Progress','Completed'], default: 'Pending' },
}, { timestamps: true });
```

- `user` — required ObjectId referencing `User`, indexed for fast user-specific queries.
- `title` — required, trimmed string.
- `description` — optional string, default empty.
- `subject` — optional string, default empty.
- `dueDate` — required string (stored as ISO date string `YYYY-MM-DD`).
- `dueTime` — optional string (stored as `HH:MM`).
- `priority` — enum `Low`, `Medium`, `High`; default `Medium`.
- `status` — enum `Pending`, `In Progress`, `Completed`; default `Pending`.
- `timestamps` — adds `createdAt` and `updatedAt`.

### 7.3 Data types

| Field | Type | Notes |
|-------|------|-------|
| User._id | ObjectId | Auto-generated primary key |
| User.name | String | Required, trimmed |
| User.email | String | Required, unique, lowercase |
| User.password | String | Required, bcrypt hash, select:false |
| User.createdAt / updatedAt | Date | Timestamps |
| Task._id | ObjectId | Auto-generated primary key |
| Task.user | ObjectId | Refers to User, indexed |
| Task.title | String | Required |
| Task.description | String | Default '' |
| Task.subject | String | Default '' |
| Task.dueDate | String | Required, `YYYY-MM-DD` |
| Task.dueTime | String | Default '', `HH:MM` |
| Task.priority | String | Enum Low/Medium/High |
| Task.status | String | Enum Pending/In Progress/Completed |
| Task.createdAt / updatedAt | Date | Timestamps |

### 7.4 User-task relationships

A one-to-many relationship exists from `User` to `Task`. Each task document stores `user: ObjectId` referencing its owner. All task queries filter by `user: req.userId`, ensuring a user can only access their own tasks. There is no cascade delete configured; deleting a user does not automatically delete their tasks in the current implementation.

### 7.5 CRUD operations

| Operation | Endpoint | Method | Controller |
|-----------|----------|--------|------------|
| List tasks | `/api/tasks` | GET | `task.list` |
| Create task | `/api/tasks` | POST | `task.create` |
| Read one task | `/api/tasks/:id` | GET | `task.getOne` |
| Update task | `/api/tasks/:id` | PUT | `task.update` |
| Delete task | `/api/tasks/:id` | DELETE | `task.remove` |

All task CRUD operations are protected by `auth` middleware and filter by `user: req.userId`.

### 7.6 Data validation

- Mongoose schema validation enforces required fields, enums, and types.
- `express-validator` is installed as a dependency but is not invoked in the inspected route/controller code; validation is performed inline in controllers (e.g., checking for required fields) and on the frontend (Register/Login/Tasks forms).
- Password hashing occurs in the User `pre('save')` hook.

### 7.7 User-specific data isolation

Every task query uses `{ user: req.userId }` as part of the filter:
- `Task.find({ user: req.userId })` — list.
- `Task.create({ ...req.body, user: req.userId })` — create.
- `Task.findOne({ _id: req.params.id, user: req.userId })` — read one.
- `Task.findOneAndUpdate({ _id: req.params.id, user: req.userId }, ...)` — update.
- `Task.findOneAndDelete({ _id: req.params.id, user: req.userId })` — delete.

The `auth` middleware extracts `req.userId` from the verified JWT, so unauthenticated or differently authenticated users cannot access another user's tasks.

### 7.8 Mermaid database diagram

```mermaid
erDiagram
    USER ||--o{ TASK : owns
    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        datetime createdAt
        datetime updatedAt
    }
    TASK {
        ObjectId _id PK
        ObjectId user FK
        string title
        string description
        string subject
        string dueDate
        string dueTime
        enum priority
        enum status
        datetime createdAt
        datetime updatedAt
    }
```

---

## 8. API Documentation

Base URL: `http://localhost:5000/api` (configurable via `PORT` and `CLIENT_URL` environment variables). All request/response bodies are JSON. Protected routes require a valid `token` HTTP-only cookie.

### 8.1 Authentication

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/auth/register` | POST | No | Register a new user |
| `/api/auth/login` | POST | No | Log in and set session cookie |
| `/api/auth/logout` | POST | No | Clear session cookie |
| `/api/auth/me` | GET | Yes | Get current user profile |

**Register request body:**
```json
{
  "name": "Alex Johnson",
  "email": "alex@studypro.com",
  "password": "securePass123"
}
```

**Register response (201):**
```json
{
  "user": { "id": "64f...", "name": "Alex Johnson", "email": "alex@studypro.com", "createdAt": "2026-..." }
}
```

**Login request body:**
```json
{
  "email": "alex@studypro.com",
  "password": "securePass123"
}
```

**Login response (200):**
```json
{
  "user": { "id": "64f...", "name": "Alex Johnson", "email": "alex@studypro.com", "createdAt": "2026-..." }
}
```

**Error responses:**
- `400` — All fields required.
- `401` — Invalid credentials / Unauthorized / Invalid or expired session.
- `409` — Email already in use.
- `500` — Server error.

### 8.2 Users

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/users/profile` | PUT | Yes | Update name and/or email |
| `/api/users/change-password` | PUT | Yes | Change password |

**Update profile request body:**
```json
{
  "name": "Alex Johnson",
  "email": "alex.new@studypro.com"
}
```

**Change password request body:**
```json
{
  "currentPassword": "securePass123",
  "newPassword": "newSecurePass456"
}
```

### 8.3 Tasks

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/tasks` | GET | Yes | List user's tasks (with filters) |
| `/api/tasks` | POST | Yes | Create a task |
| `/api/tasks/:id` | GET | Yes | Get a single task |
| `/api/tasks/:id` | PUT | Yes | Update a task |
| `/api/tasks/:id` | DELETE | Yes | Delete a task |

**List query parameters:**
- `search` — filters by title (case-insensitive regex).
- `subject` — exact subject match.
- `status` — exact status match (`Pending`, `In Progress`, `Completed`).
- `priority` — exact priority match (`Low`, `Medium`, `High`).
- `sortBy` — sort field (default `dueDate`).
- `sortOrder` — `asc` or `desc` (default `asc`).

**Create request body:**
```json
{
  "title": "Calculus Problem Set 4",
  "description": "Complete exercises 1-20",
  "subject": "Mathematics",
  "dueDate": "2026-10-28",
  "dueTime": "23:59",
  "priority": "High",
  "status": "Pending"
}
```

**Create response (201):**
```json
{ "task": { "_id": "...", "user": "...", "title": "Calculus Problem Set 4", ... } }
```

**Update request body:** any subset of task fields.

**Response examples:**
- `201` — task created.
- `200` — task retrieved/updated or deletion confirmation `{ "message": "Deleted" }`.
- `404` — `{ "message": "Task not found" }`.
- `401` — unauthenticated.

### 8.4 Dashboard

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/dashboard/stats` | GET | Yes | Aggregated task statistics |
| `/api/dashboard/upcoming` | GET | Yes | Upcoming uncompleted tasks (limit 10) |
| `/api/dashboard/recent` | GET | Yes | Most recent tasks (limit 5) |

**Stats response example:**
```json
{
  "total": 12,
  "completed": 7,
  "pending": 4,
  "inProgress": 1,
  "overdue": 1,
  "completionPercentage": 58,
  "dueToday": [ ... ],
  "upcoming": [ ... ],
  "recent": [ ... ]
}
```

### 8.5 Progress

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/progress/summary` | GET | Yes | Progress summary by subject and priority |

**Summary response example:**
```json
{
  "total": 12,
  "completed": 7,
  "pending": 4,
  "overdue": 1,
  "completionPercentage": 58,
  "subjectProgress": [
    { "subject": "Mathematics", "total": 3, "completed": 2, "percentage": 66 }
  ],
  "priorityDistribution": [
    { "priority": "Low", "count": 2 },
    { "priority": "Medium", "count": 5 },
    { "priority": "High", "count": 5 }
  ]
}
```

### 8.6 Health

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/health` | GET | No | Health check |

**Response:** `{ "status": "ok" }`

### 8.7 HTTP status codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad request (missing/invalid fields) |
| 401 | Unauthorized / invalid credentials / invalid or expired session |
| 404 | Resource not found |
| 409 | Email already in use |
| 500 | Server error |

### 8.8 Error handling

The server uses a global error middleware (`server/middleware/error.middleware.js`) that logs the error and responds with `status` (default 500) and `{ message: err.message || 'Server error' }`. Controllers wrap logic in try/catch and forward errors to `next(e)` or return status-specific responses directly.

---

## 9. Algorithms and Technical Implementation

### 9.1 Authentication workflow

```mermaid
sequenceDiagram
    participant C as Client (Browser)
    participant S as Server (Express)
    participant D as MongoDB

    C->>S: POST /api/auth/register {name, email, password}
    S->>D: User.findOne({ email })
    alt email exists
        S-->>C: 409 { message: 'Email already in use' }
    else
        S->>S: bcrypt.hash(password, 10)
        S->>D: User.create({ name, email, password })
        S->>S: jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' })
        S->>S: set HTTP-only cookie token
        S-->>C: 201 { user }
    end

    C->>S: POST /api/auth/login { email, password }
    S->>D: User.findOne({ email }).select('+password')
    S->>S: bcrypt.compare(password, storedHash)
    alt invalid
        S-->>C: 401 { message: 'Invalid credentials' }
    else
        S->>S: jwt.sign({ id: user._id }, ...)
        S->>S: set HTTP-only cookie token
        S-->>C: 200 { user }
    end

    C->>S: GET /api/tasks (cookie sent)
    S->>S: jwt.verify(token, JWT_SECRET) → req.userId
    S->>D: Task.find({ user: req.userId })
    S-->>C: 200 { tasks }
```

### 9.2 Task management algorithms

**List with filtering and sorting** (`task.list`):
1. Extract query params: `search`, `subject`, `status`, `priority`, `sortBy`, `sortOrder`.
2. Initialize filter `{ user: req.userId }`.
3. Conditionally add `subject`, `status`, `priority` equality filters.
4. Conditionally add `title: { $regex: search, $options: 'i' }`.
5. Build sort object `{ [sortBy]: sortOrder === 'desc' ? -1 : 1 }`.
6. Execute `Task.find(filter).sort(sort)`.

**Toggle completion** (client-side `toggleComplete`):
1. Find the task in local state by `id` or `_id`.
2. New status = current status === 'Completed' ? 'Pending' : 'Completed'.
3. `PUT /api/tasks/:id` with `{ status: newStatus }`.
4. Refresh task list.

**Delete:**
1. `DELETE /api/tasks/:id` with filter `{ _id, user: req.userId }`.
2. If not found, return 404; otherwise `{ message: 'Deleted' }`.

### 9.3 User-specific task retrieval

Every read operation appends `user: req.userId` to the MongoDB query filter. This is enforced server-side by the `auth` middleware, which derives `req.userId` from the JWT. The client never sends a user ID; it is trusted only from the verified token.

### 9.4 Deadline processing

Deadlines are stored as ISO date strings (`YYYY-MM-DD`) in `dueDate`. The dashboard computes:
- `today = new Date().toISOString().slice(0,10)`
- Overdue: `t.dueDate < today && t.status !== 'Completed'`
- Due today: `t.dueDate === today`
- Upcoming: uncompleted tasks sorted by `dueDate`, sliced to 5.

String comparison works because ISO date strings sort lexicographically in chronological order.

### 9.5 Priority filtering

On the Tasks page, a priority dropdown filters the list:
```js
(!priority || t.priority === priority)
```
Sorting by priority uses a rank map `{ High: 0, Medium: 1, Low: 2 }`.

### 9.6 Progress calculations

- Completion percentage: `Math.round(completed / total * 100)` (0 if no tasks).
- Subject progress: group tasks by subject, compute completed/total per subject.
- Priority distribution: count tasks per priority level (`Low`, `Medium`, `High`).
- Overdue: tasks with `dueDate < today` and `status !== 'Completed'`.

### 9.7 Form validation

**Register (`Register.jsx`):**
- All fields required.
- Email regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
- Password length ≥ 6.
- Password and confirm must match.

**Login (`Login.jsx`):**
- All fields required.

**Tasks (`Tasks.jsx`):**
- Title and due date required before saving.

### 9.8 API request-response lifecycle

```mermaid
flowchart TD
    A[Client sends HTTP request with cookie] --> B[Express middleware: helmet, cors, json, cookie-parser]
    B --> C{Route matches?}
    C -->|No| D[404 / fallback]
    C -->|Yes| E{Protected route?}
    E -->|Yes| F[auth middleware: verify JWT cookie]
    F -->|Invalid| G[401 Unauthorized]
    F -->|Valid| H[Controller executes]
    E -->|No| H
    H --> I[Mongoose query / mutation]
    I --> J[Return JSON response]
    J --> K[Client receives response]
    H -->|Error| L[error middleware: JSON error response]
    L --> K
```

### 9.9 Computer Vision

StudyPro is **not** a computer vision project. The application does not process images, video, or visual input beyond standard UI rendering. There are no computer vision models, image-processing algorithms, object detection, facial recognition, OCR, or machine-learning components in the codebase.

The only image asset in the project is a static hero illustration (`client/src/assets/hero.png`) used decoratively. All task data is textual (title, description, subject, dates, priority, status) and stored in MongoDB. The charts on the Progress page are generated by Recharts from computed task aggregates, not from image analysis.

The actual software architecture consists of a React frontend, Express backend, MongoDB database, JWT authentication, bcrypt password hashing, and REST API communication as described throughout this document.

---

## 10. User Interface and Visual Documentation

### 10.1 Available image asset

The project contains one image asset:

- `client/src/assets/hero.png` — hero illustration referenced in the project.

There are no dedicated application screenshot files (PNG/JPG) in the repository. Screenshots of the running application (landing page, login/register, dashboard, tasks, calendar, progress, profile, responsive layouts) would need to be captured and added to the project before they can be embedded here.

### 10.2 Landing page

**File:** `client/src/pages/public/Landing.jsx`

The public landing page features:
- Hero headline: "Take Control of Your Academic Life."
- Subtitle describing assignment organization, deadline management, and progress tracking.
- "Get Started" call-to-action linking to `/register`.
- Statistic cards (mock display: Total Tasks 12, Completed 7, Pending 4, Overdue 1).
- Six feature cards: Smart Task Management, Deadline Tracking, Study Calendar, Academic Progress Tracking, Subject Organization, Productivity Overview.
- "How It Works" four-step section.
- Final call-to-action section.

### 10.3 Login and registration pages

**Files:** `client/src/pages/auth/Login.jsx`, `client/src/pages/auth/Register.jsx`

Both are centered forms with a maximum width of `md`. Login accepts email and password with a show/hide toggle. Register accepts full name, email, password, and confirm password with inline validation and show/hide toggles. Errors are displayed in red below the form.

### 10.4 Dashboard

**File:** `client/src/pages/app/Dashboard.jsx`

Shows a personalized welcome message, four statistic cards (Total Tasks, Completed, Pending, Overdue), today's tasks list, upcoming deadlines list, and action links to add/view tasks or open the calendar.

### 10.5 Task management interface

**File:** `client/src/pages/app/Tasks.jsx`

A responsive table with search, subject/status/priority filters, sort options (deadline/priority), and a reset button. Each row shows title, subject, due date/time, priority, status, and action buttons (toggle complete, edit, delete). An "Add" button opens a create/edit modal with fields for all task attributes.

### 10.6 Calendar

**File:** `client/src/pages/app/Calendar.jsx`

A monthly grid with navigation arrows. Each day cell lists tasks due that day, color-coded by status (green = completed, red = overdue, amber = default). Clicking a task opens a detail modal. Today's date is highlighted with an indigo border and background.

### 10.7 Progress tracking

**File:** `client/src/pages/app/Progress.jsx`

Four statistic cards (completion %, completed, pending, overdue) followed by three charts:
- Completion split pie chart (Completed vs Pending).
- Subject progress bar chart (completion percentage per subject).
- Priority workload bar chart (task count per priority).

### 10.8 Profile

**File:** `client/src/pages/app/Profile.jsx`

Two forms: Profile (name, email, save) and Change Password (current password, new password, update). A logout button is displayed below.

### 10.9 Responsive layouts

**Files:** `client/src/layouts/AppLayout.jsx`, `client/src/layouts/PublicLayout.jsx`

- Desktop: fixed sidebar with navigation links and logout.
- Mobile: hamburger menu opens a fixed overlay sidebar; top navigation links collapse.
- All pages use responsive Tailwind classes (`sm:`, `md:`, `lg:`) for grids, padding, and visibility.

### 10.10 Mermaid UI navigation diagram

```mermaid
graph TD
    Landing[Landing /] --> Login[/login]
    Landing --> Register[/register]
    Login --> Dashboard[/dashboard]
    Register --> Dashboard
    Dashboard --> Tasks[/tasks]
    Dashboard --> Calendar[/calendar]
    Dashboard --> Progress[/progress]
    Dashboard --> Profile[/profile]
    Tasks --> Calendar
    Tasks --> Progress
    Tasks --> Profile
    style Landing fill:#f9f,stroke:#333
    style Login fill:#bbf,stroke:#333
    style Register fill:#bbf,stroke:#333
    style Dashboard fill:#bfb,stroke:#333
    style Tasks fill:#bfb,stroke:#333
    style Calendar fill:#bfb,stroke:#333
    style Progress fill:#bfb,stroke:#333
    style Profile fill:#bfb,stroke:#333
```

---

## 11. Testing and Validation

### 11.1 Existing testing tools

No test files, test scripts, or testing frameworks (e.g., Jest, Vitest, React Testing Library, Supertest) are present in the repository. The `client/package.json` lists `oxlint` for linting only. There is no `test` script in either `client/package.json` or `server/package.json`.

### 11.2 Validation performed

Validation is performed at runtime through:
- Mongoose schema validation (required fields, enums, types).
- Inline controller checks (required fields, duplicate email, credential verification).
- Frontend form validation (required fields, email format, password length, password match).
- Express global error middleware for unhandled errors.

No automated unit, integration, API, authentication, CRUD, user isolation, or responsive tests have been executed. The following table reflects validation logic present in the code, not executed test results.

### 11.3 Test case table (validation logic, not executed tests)

| Test area | Case | Expected result | Status |
|-----------|------|-----------------|--------|
| Registration | Valid name, email, password | User created, 201, cookie set | Not executed |
| Registration | Duplicate email | 409, 'Email already in use' | Not executed |
| Registration | Missing field | 400, 'All fields required' | Not executed |
| Login | Valid credentials | 200, user object, cookie set | Not executed |
| Login | Invalid credentials | 401, 'Invalid credentials' | Not executed |
| Login | Missing field | 400 client-side error | Not executed |
| Auth middleware | Request without token | 401, 'Unauthorized' | Not executed |
| Auth middleware | Expired/invalid token | 401, 'Invalid or expired session' | Not executed |
| Task create | Valid task fields | 201, task created with user ID | Not executed |
| Task create | Missing title/dueDate | Client-side save blocked | Not executed |
| Task list | Authenticated user | Returns only that user's tasks | Not executed |
| Task update | Own task ID | 200, updated task returned | Not executed |
| Task update | Another user's task ID | 404, 'Task not found' | Not executed |
| Task delete | Own task ID | 200, 'Deleted' | Not executed |
| Dashboard stats | User with tasks | Aggregated counts and percentages | Not executed |
| Progress summary | User with tasks | Subject progress and priority distribution | Not executed |
| Profile update | Valid name/email | 200, updated user returned | Not executed |
| Change password | Correct current password | 200, 'Password changed' | Not executed |
| Change password | Wrong current password | 400, 'Current password incorrect' | Not executed |
| Responsive layout | Mobile viewport | Sidebar collapses to overlay menu | Not executed |

### 11.4 Recommendation for future testing

To achieve production-grade confidence, the project should add:
- Unit tests for controllers and utility functions.
- Integration tests for API endpoints (Supertest).
- Frontend component tests (React Testing Library / Vitest).
- Authentication and user-isolation tests.
- End-to-end tests for critical user flows.

---

## 12. Security

### 12.1 Implemented security controls

| Control | Implementation | Location |
|---------|---------------|----------|
| Authentication | JWT signed with `JWT_SECRET`, 7-day expiry | `server/controllers/auth.controller.js` |
| Session storage | HTTP-only, SameSite=Lax cookie (`secure` in production) | `server/controllers/auth.controller.js: setCookie` |
| Password hashing | bcryptjs with 10 salt rounds, hashed in `pre('save')` | `server/models/User.js` |
| Password not exposed | `select: false` on password field; `toSafe()` omits it | `server/models/User.js` |
| Route protection | `auth` middleware verifies JWT cookie, sets `req.userId` | `server/middleware/auth.middleware.js` |
| Client route protection | `ProtectedRoute` redirects to `/login` when unauthenticated | `client/src/routes/ProtectedRoute.jsx` |
| CORS | Configured with `CLIENT_URL` origin and `credentials: true` | `server/app.js` |
| Rate limiting | 100 requests per 15 min on `/api/auth` | `server/app.js` |
| Security headers | Helmet middleware | `server/app.js` |
| Input validation | Mongoose schema validation + inline controller checks | Controllers and models |
| User data isolation | All task queries filtered by `user: req.userId` | Task controller |
| Cookie credentials | Axios `withCredentials: true` | `client/src/services/api.js` |

### 12.2 Distinction: implemented vs recommended

**Implemented:**
- JWT authentication with HTTP-only cookies.
- bcrypt password hashing.
- Protected server routes via auth middleware.
- Protected client routes via `ProtectedRoute`.
- CORS with credentials.
- Rate limiting on auth routes.
- Helmet security headers.
- User-scoped task queries.

**Recommended (not implemented):**
- Password strength enforcement beyond minimum length.
- Email verification flow.
- Password reset via email token.
- Refresh token rotation.
- Account lockout after repeated failed login attempts.
- CSRF protection beyond SameSite cookies.
- Content Security Policy (CSP) beyond Helmet defaults.
- MongoDB connection with TLS/authentication in production.
- Input sanitization via `express-validator` (installed but unused).

### 12.3 Environment variables

Environment variables are loaded from `.env` (not committed) with `.env.example` provided. Variables include `PORT`, `NODE_ENV`, `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL`. No credentials or secrets are exposed in this document.

---

## 13. Installation and Setup

### 13.1 Prerequisites

- Node.js (LTS recommended) and npm
- MongoDB (local instance or a MongoDB connection URI)
- Git

### 13.2 Repository cloning

```powershell
git clone https://github.com/megapoudel-ops/Student-Task-Assignment-Manager.git
cd Student-Task-Assignment-Manager
```

### 13.3 Backend setup

```powershell
cd server
npm ci
Copy-Item .env.example .env
```

Edit `server/.env` and set a secure `JWT_SECRET`. Adjust `MONGODB_URI` if MongoDB is not on the default local URI. Example `.env`:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/studypro
JWT_SECRET=<replace with a secure random secret>
CLIENT_URL=http://localhost:5173
```

Start the backend:

```powershell
npm run dev
```

The API defaults to `http://localhost:5000`.

### 13.4 Frontend setup

In a second terminal:

```powershell
cd client
npm ci
npm run dev
```

The frontend defaults to `http://localhost:5173`. The API URL can be overridden with `VITE_API_URL`.

### 13.5 Running the application

1. Start MongoDB (ensure it is running on the configured URI).
2. Start the backend (`npm run dev` in `server/`).
3. Start the frontend (`npm run dev` in `client/`).
4. Open `http://localhost:5173` in a browser.
5. Register a new account or log in, then navigate to the dashboard.

### 13.6 Production build

Frontend:

```powershell
cd client
npm run build
```

Backend:

```powershell
cd server
npm start
```

Set `NODE_ENV=production` and `JWT_SECRET` to a secure value before production deployment.

---

## 14. Project Directory Structure

```
StudyPro/
├── README.md                      # This documentation file
├── .gitignore                     # Global ignore rules
├── client/                        # React + Vite frontend
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── index.html                 # HTML entry point
│   ├── package.json               # Frontend dependencies & scripts
│   ├── package-lock.json
│   ├── vite.config.js             # Vite config (React + Tailwind plugins, port 5173)
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   └── src/
│       ├── main.jsx               # React entry point with providers & router
│       ├── index.css              # Tailwind import + CSS variables
│       ├── App.css                # Component-specific styles
│       ├── App.jsx                # Route definitions
│       ├── assets/
│       │   ├── hero.png           # Hero illustration
│       │   ├── react.svg
│       │   └── vite.svg
│       ├── context/
│       │   ├── AuthContext.jsx    # Session state (user, login, logout, etc.)
│       │   └── TaskContext.jsx    # Task state (list, add, update, delete, toggle)
│       ├── layouts/
│       │   ├── AppLayout.jsx      # Authenticated layout with sidebar
│       │   └── PublicLayout.jsx   # Public layout with header/footer
│       ├── mocks/
│       │   └── data.js            # Mock user, subjects, initial tasks
│       ├── pages/
│       │   ├── public/
│       │   │   └── Landing.jsx
│       │   ├── auth/
│       │   │   ├── Login.jsx
│       │   │   └── Register.jsx
│       │   └── app/
│       │       ├── Dashboard.jsx
│       │       ├── Tasks.jsx
│       │       ├── Calendar.jsx
│       │       ├── Progress.jsx
│       │       └── Profile.jsx
│       ├── routes/
│       │   └── ProtectedRoute.jsx # Auth guard for client routes
│       └── services/
│           └── api.js             # Axios instance (baseURL, withCredentials)
├── server/                        # Node.js + Express backend
│   ├── .env                       # Local environment variables (not committed)
│   ├── .env.example               # Example environment variables
│   ├── .gitignore
│   ├── app.js                     # Express app: middleware + route mounting
│   ├── package.json               # Backend dependencies & scripts
│   ├── package-lock.json
│   ├── server.js                  # Entry point: connect DB, start server
│   ├── config/
│   │   └── database.js            # Mongoose connection
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   ├── task.controller.js
│   │   ├── dashboard.controller.js
│   │   └── progress.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js     # JWT verification
│   │   └── error.middleware.js    # Global error handler
│   ├── models/
│   │   ├── User.js                # User schema & model
│   │   └── Task.js                # Task schema & model
│   └── routes/
│       ├── auth.routes.js
│       ├── user.routes.js
│       ├── task.routes.js
│       ├── dashboard.routes.js
│       └── progress.routes.js
```

### Important files

| File | Purpose |
|------|---------|
| `client/src/main.jsx` | App entry point; wraps with `BrowserRouter`, `AuthProvider`, `TaskProvider` |
| `client/src/App.jsx` | Route definitions (public and protected routes) |
| `client/src/services/api.js` | Axios client with credentials enabled |
| `client/src/context/AuthContext.jsx` | Authentication state and actions |
| `client/src/context/TaskContext.jsx` | Task state and CRUD actions |
| `server/server.js` | Connects to MongoDB and starts the Express server |
| `server/app.js` | Configures middleware and mounts API routes |
| `server/config/database.js` | Mongoose connection to MongoDB |
| `server/middleware/auth.middleware.js` | Verifies JWT cookie, sets `req.userId` |
| `server/models/User.js` | User schema with password hashing |
| `server/models/Task.js` | Task schema with user reference |

---

## 15. Results and Discussion

### 15.1 Project outcomes

StudyPro delivers a functional MERN stack task management application with user authentication, task CRUD, deadline and priority management, dashboard statistics, calendar view, progress charts, profile management, and responsive layout. The client and server communicate over a REST API with cookie-based JWT authentication.

### 15.2 Achievement of objectives

| Objective | Achieved | Evidence |
|-----------|----------|----------|
| User registration/login | Yes | `/api/auth/register`, `/api/auth/login`, JWT cookie |
| Task CRUD | Yes | `/api/tasks` endpoints, Tasks page modal |
| Task completion | Yes | `toggleComplete`, status toggle Pending/Completed |
| Deadline management | Yes | `dueDate`/`dueTime` fields, overdue/due-today logic |
| Priority management | Yes | Priority enum, filter, sort, workload chart |
| Calendar | Yes | Monthly calendar page |
| Progress tracking | Yes | Progress page with charts, `/api/progress/summary` |
| Profile management | Yes | Profile page, `/api/users/profile`, change password |
| Responsive interface | Yes | Tailwind responsive classes, mobile sidebar |
| User data isolation | Yes | `user: req.userId` filter on all task queries |

### 15.3 System functionality

Core user flows are fully implemented: register → login → create tasks → view dashboard/calendar/progress → edit/delete tasks → update profile → logout. Data is persisted in MongoDB and scoped to the authenticated user.

### 15.4 Strengths

- Clear separation of frontend and backend with a well-defined API boundary.
- Cookie-based JWT authentication reduces exposure of tokens in localStorage.
- User-specific data isolation enforced at the database query level.
- Responsive UI works on desktop and mobile.
- Progress visualization with Recharts provides insight into workload.
- Modular structure (controllers, routes, models, middleware) aids maintainability.

### 15.5 Limitations

- No automated test suite exists.
- `express-validator` is installed but not used for request validation.
- No email notifications, password reset, or email verification.
- No file attachments or rich-text task descriptions.
- No collaborative or shared task features.
- No cascade delete when a user is removed.
- Deadlines use date strings rather than native Date fields, limiting date-range queries.

### 15.6 Technical challenges

- Ensuring cookie-based authentication works cross-origin with `withCredentials: true` and CORS `credentials: true`.
- Keeping client-side task state synchronized with the server after mutations (TaskContext refresh pattern).
- Computing overdue/due-today logic consistently between client (Dashboard) and server (dashboard controller).
- Maintaining user data isolation across all task query paths.

---

## 16. Future Enhancements

The following enhancements are proposed and are **not** part of the current implementation:

- **Email notifications:** Send deadline reminders and overdue alerts via email.
- **Calendar synchronization:** Integrate with Google Calendar, Outlook, or iCal for external calendar sync.
- **Advanced analytics:** Time-spent tracking, weekly productivity trends, and exportable reports.
- **AI-assisted task prioritization:** Machine-learning-based suggestions for task ordering and estimated effort.
- **Collaborative study features:** Shared task lists, group projects, and comments.
- **Accessibility improvements:** ARIA labels, keyboard navigation, screen-reader support, and color-contrast enhancements.
- **Password reset:** Email-based password reset flow with time-limited tokens.
- **File attachments:** Allow attaching documents or images to tasks.
- **Native Date fields:** Store deadlines as MongoDB Date types for richer querying.

---

## 17. Conclusion

StudyPro is a complete, responsive MERN stack student task management website that addresses the problem of fragmented academic task tracking. It provides secure user registration and authentication, full task lifecycle management, deadline and priority handling, a calendar view, progress visualization with charts, profile management, and a responsive interface. User data is isolated per account through server-enquired queries filtered by the authenticated user's ID.

The project achieves its stated objectives and provides a solid foundation for a student productivity tool. Future work should focus on adding automated testing, email notifications, calendar synchronization, and accessibility enhancements to extend its utility.

---

## 18. References

All references use BCU Harvard style where publication information is available. URLs are provided for official documentation.

1. Meta (n.d.) React – A JavaScript library for building user interfaces. Available at: https://react.dev/ (Accessed: 6 December 2026).
2. Vite (n.d.) Vite – Next generation frontend tooling. Available at: https://vitejs.dev/ (Accessed: 6 December 2026).
3. Tailwind Labs (n.d.) Tailwind CSS – A utility-first CSS framework. Available at: https://tailwindcss.com/ (Accessed: 6 December 2026).
4. Node.js (n.d.) Node.js documentation. Available at: https://nodejs.org/en/docs/ (Accessed: 6 December 2026).
5. Express.js (n.d.) Express.js – Fast, unopinionated, minimalist web framework for Node.js. Available at: https://expressjs.com/ (Accessed: 6 December 2026).
6. MongoDB (n.d.) MongoDB documentation. Available at: https://www.mongodb.com/docs/ (Accessed: 6 December 2026).
7. Mongoose (n.d.) Mongoose – MongoDB object modeling for Node.js. Available at: https://mongoosejs.com/docs/ (Accessed: 6 December 2026).
8. Axios (n.d.) Axios – Promise-based HTTP client. Available at: https://axios-http.com/ (Accessed: 6 December 2026).
9. Recharts (n.d.) Recharts – React charting library. Available at: https://recharts.org/ (Accessed: 6 December 2026).
10. React Router (n.d.) React Router – Declarative routing for React. Available at: https://reactrouter.com/ (Accessed: 6 December 2026).
11. Lucide (n.d.) Lucide – Icon library. Available at: https://lucide.dev/ (Accessed: 6 December 2026).

---

*Document generated from inspection of the StudyPro source code at `D:\StudyPro`. No source code, database schema, or application functionality was modified during the creation of this document.*
