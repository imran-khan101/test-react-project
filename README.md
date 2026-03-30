# test-react-project

A React sandbox for experimenting with components, hooks, and libraries.

## Stack

- **Vite** — dev server and bundler
- **React 19** + **TypeScript**
- **Tailwind CSS v4** — utility-first styling
- **React Router v7** — client-side routing (`createBrowserRouter`)
- **ESLint** + **Prettier** — linting and formatting
- **Vitest** + **React Testing Library** — unit tests

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server at `http://localhost:5173` |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Format source files with Prettier |
| `npm run test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run coverage` | Generate test coverage report |

## Routes

| Path | Component |
|---|---|
| `/` | `src/pages/Home.tsx` |
| `/about` | `src/pages/About.tsx` |

Add new routes in `src/main.tsx`.
