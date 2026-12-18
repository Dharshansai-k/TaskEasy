# TaskFlow architecture

TaskFlow uses a React single-page application and an Express REST API. MongoDB stores users and tasks through Mongoose.

```mermaid
flowchart TD
    A[User opens TaskFlow] --> B{Authenticated?}
    B -->|No| C[Register / Login]
    C --> D[JWT Authentication]
    B -->|Yes| E[Dashboard]
    D --> E
    E --> F[Create / View / Edit / Delete Tasks]
    F --> G[React API Service]
    G --> H[Express REST API]
    H --> I[Authentication Middleware]
    I --> J[Validation]
    J --> K[Task Controller]
    K --> L[Mongoose Model]
    L --> M[(MongoDB)]
    M --> N[API JSON Response]
    N --> O[Update React UI]
```

## Components

- **Frontend:** React pages and reusable task/dashboard components. `services/` owns HTTP requests; `AuthContext` manages the authenticated session.
- **Backend:** Express routes apply authentication and request validation before controllers call the task service or Mongoose models.
- **Persistence:** each task references its owner. Task reads and mutations are scoped to the authenticated user.
- **Authentication:** passwords are hashed with bcrypt; signed JWTs are sent as bearer tokens and checked by authentication middleware.

## Main endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in and receive a JWT |
| GET | `/api/auth/me` | Read the current user |
| GET | `/api/tasks` | List tasks, optionally filtered by status, priority, or search text |
| GET | `/api/tasks/stats` | Read task totals by status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Read one owned task |
| PUT | `/api/tasks/:id` | Update one owned task |
| DELETE | `/api/tasks/:id` | Delete one owned task |
