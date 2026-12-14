# DashBoard-React

A Trello-style **Kanban task board** built with **React 19**, **TypeScript**, and **Tailwind CSS v4**. It demonstrates a modern Vite-based frontend: client-side routing, a protected dashboard layout, drag-and-drop task management, and REST API integration.

> **Note:** This is a front-end demo project. Accounts and tasks are stored in the browser's `localStorage`; there is no backend. See [Current Limitations](#current-limitations).

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Available Scripts](#available-scripts)
- [Routes](#routes)
- [Data & Privacy](#data--privacy)
- [External API](#external-api)
- [Deployment](#deployment)
- [Current Limitations](#current-limitations)
- [Roadmap](#roadmap)
- [Documentation](#documentation)
- [Contributing](#contributing)

---

## Features

### Authentication (local accounts)

- Sign up with a name, email, and password
- Passwords are hashed with a per-user salt (SHA-256 via Web Crypto, with a fallback for non-secure contexts)
- Session is stored in `localStorage` and checked by `ProtectedRoute`
- Log out clears the session
- No hard-coded credentials

> This is client-side authentication for demo/learning purposes. It is **not** production security — see [Current Limitations](#current-limitations).

### Task Board

- Kanban board with four columns: **Backlog**, **In Progress**, **Pending**, **Done**
- Create task cards from each column
- Delete task cards
- Edit a task's description in a details modal
- Drag & drop tasks between columns (`@dnd-kit/react`, default `Delay` + `Distance` activation so fast drags start immediately)
- Drop-target highlighting while dragging
- **Tasks persist in `localStorage`**, so they survive a page refresh

### Dashboard Layout

- Top navbar with a mobile hamburger menu
- Sidebar navigation on desktop
- Responsive layout without page overflow

### Profile

- Fetches a user from the DummyJSON API
- Loading spinner and error message states
- Edit-profile modal (sends a `PATCH` request to DummyJSON) with success/error feedback

### Other

- About page (Persian, RTL)
- Custom 404 page with a redirect back to sign-in
- Error boundary with a friendly fallback screen
- Reusable UI components (`Buttons`, `Inputs`, `Loader`, `ErrorSuccess`)
- Shared TypeScript types in `src/Types`
- Unit tests for the id generator and password hashing

---

## Tech Stack

| Technology                | Version     | Purpose                          |
| ------------------------- | ----------- | -------------------------------- |
| React                     | 19          | UI library                       |
| TypeScript                | 6           | Type safety                      |
| Vite                      | 8           | Dev server & build tool          |
| Tailwind CSS              | 4           | Styling (`@tailwindcss/vite`)    |
| React Router              | 7           | Routing (`createBrowserRouter`)  |
| @dnd-kit/react            | 0.5         | Drag & drop                      |
| Fetch API                 | —           | HTTP requests (DummyJSON)        |
| LocalStorage              | —           | Accounts, session, and tasks     |
| Web Crypto                | —           | Password hashing                 |
| ESLint + typescript-eslint| 10 / 8      | Linting                          |
| Vitest                    | 5           | Unit tests                       |

---

## Project Structure

```text
src/
├── assets/                     # images and SVG assets
│   ├── Auth/
│   ├── icon/
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
├── Components/                 # reusable UI components
│   ├── buttons.tsx
│   ├── EditProfileModal.tsx
│   ├── ErrorBoundary.tsx
│   ├── ErrorSuccess.tsx
│   ├── Inputs.tsx
│   ├── Loader.tsx
│   ├── Navbar.tsx
│   ├── ProtectedRoute.tsx
│   ├── Sidebar.tsx
│   ├── TaskBoard.tsx
│   ├── TaskCard.tsx
│   ├── TaskColumn.tsx
│   └── TaskDetailsModal.tsx
├── Hooks/
│   └── useLocalStorage.ts      # state synced with localStorage
├── Layout/
│   ├── AuthLayout.tsx
│   └── Dashboard.tsx
├── Pages/
│   ├── Auth-page/
│   │   ├── Signin.tsx
│   │   └── Signup.tsx
│   └── Dashboard-page/
│       ├── About.tsx
│       ├── Home.tsx
│       ├── NotFound.tsx
│       └── Profile.tsx
├── router/
│   └── AppRoutes.tsx
├── Types/
│   └── Types.ts
├── Utils/
│   ├── auth.ts                 # sign up / sign in / session
│   ├── auth.test.ts
│   ├── id.ts                   # secure-context-safe id generator
│   ├── id.test.ts
│   └── storage.ts              # safe localStorage helpers
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

---

## Getting Started

### Prerequisites

- **Node.js** 20.19+ or 22.12+ (Vite 8 requirement)
- **npm** 10+

### Installation

```bash
git clone https://github.com/MohammadJLakzaie/DashBoard-React.git
cd DashBoard-React
npm install
```

### Run the development server

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

The output is generated in the `dist/` folder. Preview it locally with:

```bash
npm run preview
```

---

## Usage

1. Open the app and go to **Sign up**.
2. Enter a name, a valid email, and a password of at least 6 characters.
3. You are signed in automatically and taken to the task board.
4. Later, sign in on the `/` page with the same email and password.
5. Use **خروج** (logout) in the navbar to end the session.

Accounts and tasks are kept in your browser's `localStorage`. Clearing site data removes them.

---

## Available Scripts

| Command               | Description                                            |
| --------------------- | ------------------------------------------------------ |
| `npm run dev`         | Start the Vite development server with HMR             |
| `npm run build`       | Type-check with `tsc -b` and create a production build |
| `npm run lint`        | Run ESLint across the project                          |
| `npm run preview`     | Serve the production build locally for preview         |
| `npm test`            | Run the unit tests once with Vitest                    |
| `npm run test:watch`  | Run the unit tests in watch mode                       |

---

## Routes

| Path           | Page        | Access    |
| -------------- | ----------- | --------- |
| `/`            | Sign in     | Public    |
| `/signup`      | Sign up     | Public    |
| `/app/home`    | Task board  | Protected |
| `/app/profile` | Profile     | Protected |
| `/app/about`   | About       | Protected |
| `*`            | 404         | Public    |

Visiting `/app` redirects to `/app/home`. Unauthenticated visits to protected routes redirect to `/`.

---

## Data & Privacy

The following keys are stored in the browser's `localStorage`:

| Key                 | Contents                                       |
| ------------------- | ---------------------------------------------- |
| `dashboard_users`   | Accounts (id, name, email, salt, password hash) |
| `dashboard_session` | Current session (user id + token)               |
| `dashboard_tasks`   | Task cards                                      |

No data is sent to a server except the DummyJSON profile requests. Clearing browser site data removes all local accounts and tasks.

---

## External API

The profile page uses the free [DummyJSON](https://dummyjson.com/) API:

- `GET https://dummyjson.com/users/1` — load the displayed user
- `PATCH https://dummyjson.com/users/1` — submitted by the edit-profile modal

No API key is required. These calls are for demonstration only; changes are not stored.

---

## Deployment

The app uses a browser router, so static hosts must serve `index.html` for every route. Ready-to-use configuration is included:

- `public/_redirects` — for Netlify
- `vercel.json` — for Vercel

For any other static host, add an SPA fallback rewrite from `/*` to `/index.html`.

---

## Current Limitations

- **Client-side authentication only** — accounts and password hashes live in `localStorage`. Anyone with DevTools access can inspect them; this is not secure against a real attacker. A production app needs a backend with salted, slow hashing (e.g. bcrypt/argon2) and HTTP-only session cookies.
- **Tasks are per-browser** — `localStorage` is not shared between browsers or devices.
- **Profile edits are demo-only** — the DummyJSON `PATCH` does not really update the user.
- **No backend** — there is no server-side task or user storage.

---

## Roadmap

- [ ] Move accounts and tasks to a real backend
- [ ] Add "remember me" / refresh-token sessions
- [ ] Edit task titles and manual card ordering
- [ ] Search and filter tasks
- [ ] Dark mode
- [ ] Component and end-to-end tests
- [ ] CI pipeline

---

## Documentation

- [`CHANGES.md`](./CHANGES.md) — full fix report: what changed, where, and what happens now.
- [`problem.md`](./problem.md) — the original list of issues found in the project.

---

## Contributing

Contributions are welcome. To get started:

1. Fork the repository and create a new branch from `develop`.
2. Install dependencies with `npm install`.
3. Make your changes, then verify them with:
   ```bash
   npm run lint
   npm test
   npm run build
   ```
4. Open a pull request with a clear description of the change.

**Guidelines**

- Use TypeScript and functional components with hooks.
- Keep components small and reusable; place shared types in `src/Types`.
- Style with Tailwind CSS utility classes (no inline styles unless necessary).
- Follow the existing folder conventions (`Components`, `Layout`, `Pages`, `router`, `Types`, `Utils`, `Hooks`).
