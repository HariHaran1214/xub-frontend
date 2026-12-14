# XUB Frontend

React 18 + Vite + TypeScript frontend for the XUB (Execution UnBound) innovation platform.

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS 3** — custom dark theme with glassmorphism
- **Zustand** — state management (auth store with persistence)
- **Framer Motion** — animations
- **Lucide React** — icons
- **React Router 6** — routing with lazy loading
- **Axios** — API client with JWT refresh interceptor
- **Recharts** — analytics charts
- **React Hot Toast** — notifications

## Setup

```bash
cd xub-frontend
npm install
npm run dev
```

The dev server starts at `http://localhost:5173` with API proxy to `http://localhost:8080`.

## Project Structure

```
src/
├── components/layout/    # Navbar, Sidebar, DashboardLayout
├── lib/                  # Axios API client
├── pages/                # Public pages (Landing, Login, Register, ChoosePath)
│   └── dashboards/       # Role dashboards (Investor, Ideator, Executor, Expert)
├── store/                # Zustand auth store
├── types/                # TypeScript interfaces
├── App.tsx               # Router with ProtectedRoute
├── main.tsx              # Entry point
└── index.css             # Global styles + Tailwind
```

## Routes

| Route | Page | Auth |
|-------|------|------|
| `/` | Landing Page | Public |
| `/choose-path` | Role Selection | Public |
| `/login` | Login | Public |
| `/register?role=ROLE` | Register | Public |
| `/dashboard/investor` | Investor Dashboard | INVESTOR |
| `/dashboard/ideator` | Ideator Studio | IDEATOR |
| `/dashboard/executor` | Executor Workshop | EXECUTOR |
| `/dashboard/expert` | Expert Dashboard | EXPERT |
| `/dashboard/ai-chat` | AI R&D Chat | Any Auth |

## Design System

- Dark theme: `#0D0D0D` background, `#1A1A2E` surfaces
- Primary: `#00C9A7` (teal) with gradient accents
- Glassmorphism cards with `backdrop-blur-xl`
- Fonts: **Outfit** (display) + **Inter** (body)
- Custom animations: float, pulse-glow, slide-up, fade-in
