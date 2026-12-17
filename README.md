# TaskFlow

TaskFlow is a full-stack task management application built with React and the MERN stack. It allows users to register and sign in, manage their personal tasks, filter tasks, update task status, view dashboard statistics, and work with a responsive interface.

## Features and Functionality

- User registration and login with JWT authentication
- Protected application routes and authenticated API requests
- Create, view, update, and delete tasks
- Assign task status, priority, and due date
- Filter tasks by status and priority
- Search tasks by title or description
- Dashboard totals and task-status chart
- User-owned task access so users cannot manage another user's tasks
- Responsive desktop and mobile navigation
- Server-side request validation and centralized error handling

## Technologies Used

### Frontend

- React 18
- Vite
- React Router
- Axios
- Lucide React
- Recharts
- Custom responsive CSS

### Backend

- Node.js with ES modules
- Express
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs
- express-validator
- Helmet
- CORS
- dotenv

### Development and Testing

- npm workspaces
- concurrently
- Node.js test runner
- Supertest

## Application Architecture

TaskFlow uses a client-server architecture:

```mermaid
flowchart LR
    Browser[React Browser Application] --> Router[React Router and AuthContext]
    Router --> API[Axios API Services]
    API -->|HTTP and Bearer JWT| Express[Express REST API]
    Express --> Auth[Authentication Middleware]
    Auth --> Validate[Request Validation]
    Validate --> Controller[Controllers and Task Service]
    Controller --> Mongoose[Mongoose Models]
    Mongoose --> MongoDB[(MongoDB)]
```

### Frontend Structure

- `frontend/src/pages` contains login, registration, dashboard, task list, create/edit, and not-found pages.
- `frontend/src/components` contains reusable layout, dashboard, task, and common components.
- `frontend/src/context` maintains authentication state.
- `frontend/src/services` handles authentication and task API requests.
- `frontend/src/routes` defines public and protected application routes.

### Backend Structure

- `backend/src/routes` defines authentication and task endpoints.
- `backend/src/validators` defines request-validation rules.
- `backend/src/middleware` handles authentication, validation, route-not-found, and error responses.
- `backend/src/controllers` coordinates HTTP requests and responses.
- `backend/src/services` contains task query and statistics logic.
- `backend/src/models` defines Mongoose user and task schemas.
- `backend/src/config/db.js` establishes the MongoDB connection.

The backend applies authentication before task routes and scopes task queries to the authenticated user's ID.

For more detail, see [docs/architecture.md](docs/architecture.md).

## Prerequisites

- Node.js 20.19 or newer
- npm
- A MongoDB database from MongoDB Atlas or a local MongoDB instance

## Setup and Installation

### 1. Clone the repository

```powershell
git clone <repository-url>
cd Figg_Cloud
```

### 2. Install dependencies

From the repository root:

```powershell
npm install
```

The root project uses npm workspaces, so this installs the frontend and backend dependencies.

### 3. Configure the backend environment

Create the local backend environment file:

```powershell
Copy-Item backend/.env.example backend/.env
```

Set values in `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=<use-a-long-random-secret>
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

For MongoDB Atlas, replace `MONGODB_URI` with the Atlas connection string for the TaskFlow database.

Keep real credentials out of source control. Do not commit `backend/.env`.

### 4. Configure the frontend environment

The frontend has a default API URL of `http://localhost:5000/api`. If that address is suitable, no frontend environment file is required.

To configure another API URL:

```powershell
Copy-Item frontend/.env.example frontend/.env
```

Update `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

### Run frontend and backend together

From the repository root:

```powershell
npm run dev
```

This starts:

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

### Run services separately

Backend:

```powershell
npm run dev --workspace backend
```

Frontend:

```powershell
npm run dev --workspace frontend
```

Open http://localhost:5173 in a browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Run frontend and backend together |
| `npm run build` | Build the React frontend for production |
| `npm test` | Run backend tests |
| `npm run dev --workspace backend` | Run only the backend |
| `npm run dev --workspace frontend` | Run only the frontend |

## API Overview

| Method | Path | Purpose |
|---|---|---|
| `POST` | `/api/auth/register` | Register a user |
| `POST` | `/api/auth/login` | Authenticate and receive a JWT |
| `GET` | `/api/auth/me` | Get the authenticated user |
| `GET` | `/api/tasks` | List the user's tasks |
| `GET` | `/api/tasks/stats` | Get task status totals |
| `POST` | `/api/tasks` | Create a task |
| `GET` | `/api/tasks/:id` | Get one owned task |
| `PUT` | `/api/tasks/:id` | Update one owned task |
| `DELETE` | `/api/tasks/:id` | Delete one owned task |

Task endpoints require:

```http
Authorization: Bearer <JWT>
```

## Testing and Verification

Run the backend tests from the repository root:

```powershell
npm test
```

Build the frontend:

```powershell
npm run build
```

Recorded verification at documentation update:

- Backend Node test suite: 4 tests passed, 0 failed.
- Frontend Vite production build: completed successfully.

## Media

The following screenshots show the main TaskFlow application screens.

### Dashboard

The dashboard displays task totals, status statistics, task progress, and recent tasks.

![TaskFlow dashboard](Media/Dashboard.png)

### All Tasks

The task list supports search, status filtering, priority filtering, and task status updates.

![TaskFlow task list](Media/Tasks.png)

### Sign In

The authentication screen provides email and password sign-in for existing users.

![TaskFlow sign-in screen](Media/signup.png)

### Create Task

The task form allows users to enter a task name, description, priority, status, and due date.

![TaskFlow create-task screen](Media/create_Task.png)

## Screenshot Paths

Application and Code0 review screenshots are stored in:

```text
docs/screenshots/
```

Available screenshot filenames:

| Screenshot | Path |
|---|---|
| React component review | `docs/screenshots/activity-01-react-review.png` |
| Express API review | `docs/screenshots/activity-02-api-review.png` |
| MongoDB schema review | `docs/screenshots/activity-03-mongodb-review.png` |
| Debugging review | `docs/screenshots/activity-04-debugging-review.png` |
| Testing and refactoring review | `docs/screenshots/activity-05-testing-review.png` |

Additional screenshots should be stored in the same directory using descriptive filenames.

## Code0 Review Documentation

TaskFlow application code was independently created. Code0 was used afterward as a code-review and learning assistant to review the existing implementation and explain potential improvements.

See [docs/code0-usage.md](docs/code0-usage.md) for the activity records and verification status.
