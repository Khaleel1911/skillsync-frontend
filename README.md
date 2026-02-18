# SkillSync Frontend

React frontend template for SkillSync – Coding Mate & Skill Exchange Platform.

## Prerequisites

- Node.js 18+ (LTS recommended)
- Backend API running (see `skillsync-backend`)
- Tailwind CSS is preconfigured in this project

## Installation

1. Open a terminal at the repo root.
2. `cd skillsync-frontend`
3. `npm install`

## Environment Variables

Create a `.env` file in `skillsync-frontend`:

```
VITE_API_URL=http://localhost:5000
```

## Run Locally

```
npm run dev
```

Vite will print the local dev URL in the terminal.

## Build for Production

```
npm run build
npm run preview
```

## Project Structure

```
skillsync-frontend/
  src/
    api/axios.js           # Axios instance + interceptors
    context/AuthContext.jsx
    components/            # Reusable UI pieces
    pages/                 # Route pages
    App.jsx                # Router + layout
    main.jsx               # App entry
    index.css              # Basic styling
```

## Authentication Flow

- Register/Login store JWT in `localStorage` under `skillsync_token`.
- Axios interceptor attaches `Authorization: Bearer <token>` for all requests.
- `AuthContext` manages user state and exposes `login`, `register`, and `logout`.
- `ProtectedRoute` restricts access to protected pages.

## API Integration Notes

- All requests use `VITE_API_URL` as base URL.
- Error messages from the backend are displayed directly in the UI.
- Ensure CORS is enabled on the backend for your frontend origin.

## Integrating New UI Later

- Replace markup inside `pages/` and `components/` without touching API calls.
- Keep API requests centralized in pages; for shared API utilities, extend `src/api/`.
- Update `index.css` or swap to a design system while keeping routing and state intact.

