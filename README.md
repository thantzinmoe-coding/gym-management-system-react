# Gym Management System — Frontend

React single-page application for the Gym Management System. It connects to the Spring Boot backend in `../gym-management-system-java` over REST and STOMP/SockJS WebSockets.

## Tech stack

- Vite 5, TypeScript, React 18
- Tailwind CSS and shadcn/ui (Radix UI primitives, Lucide icons)
- React Router v6, TanStack Query, React Hook Form + Zod
- Axios (`src/services/api.ts`) with automatic JWT bearer header injection and refresh-token retry queue
- SockJS + `@stomp/stompjs` (`src/services/socket.ts` & `src/context/NotificationContext.tsx`) for real-time Member ↔ Trainer chat, system notifications, and online status updates
- Chart.js / Recharts for admin, trainer and member dashboards

## Prerequisites

- Node.js 18+ (Node 20 used in Docker) and npm
- The Spring Boot backend running on port `8080` (see `../gym-management-system-java/README.md`)

## Configuration

Set the following environment variables in `.env` (for local Vite dev) or as Docker build arguments:

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_WS_BASE_URL=http://localhost:8080/ws
```

- `VITE_API_BASE_URL` is the root origin of the Spring Boot server (**without** `/api/v1` or trailing slash). Service modules in `src/services/` append `/api/v1/...` or `/api/chat/...` automatically.
- `VITE_WS_BASE_URL` is the backend's SockJS endpoint, `/ws` (used by `src/services/socket.ts`).

## Key features & routes

- **Public pages:** Home (`/`), About Us (`/AboutUs`), Services (`/Services`), Reviews (`/Reviews`), Contact Us (`/ContactUs`), Login (`/login`), Register (`/register`), OTP Verification (`/verify-otp`), Member & Trainer Profile Setup (`/setup/member-profile`, `/setup/trainer-profile`).
- **Member portal (`/member/*`):**
  - Dashboard (`/member/dashboard`), Book Packages with AI recommendations (`/member/packages`), Our Trainers (`/member/trainers`), My Attendance (`/member/attendance`), View Equipment (`/member/equipment`), Give Feedback (`/member/feedback`), Manage Profile (`/member/profile`), Notifications (`/member/notifications`).
  - **Chat with Trainers (`/member/chat`):** real-time chat with trainers (`src/pages/member/ChatWithTrainers.tsx`), featuring trainer search by name/email, **All Trainers / My Trainers** filter tabs, `My Trainer` badges for booked packages, online status indicators, unread badges, sound/toast notifications, and `?userId=<trainerId>` deep-linking from **Our Trainers**.
- **Trainer portal (`/trainer/*`):**
  - Dashboard (`/trainer/dashboard`), Manage Schedule (`/trainer/schedule`), My Members (`/trainer/members`), Members at Risk (`/trainer/members-at-risk`), View Packages (`/trainer/packages`), View Attendance (`/trainer/attendance`), View Equipment (`/trainer/equipment`), Update Profile (`/trainer/update-profile`), Notifications (`/trainer/notifications`).
  - **Chat with Members (`/trainer/chat`):** real-time chat with members (`src/pages/trainer/ChatWithMembers.tsx`), featuring member search by name/email, **All Members / My Members** filter tabs, `My Member` badges for assigned package bookings, online status indicators, unread badges, and `?userId=<memberId>` deep-linking from **My Members** and **Members at Risk**.
- **Admin portal (`/admin/*`):**
  - Dashboard (`/admin/dashboard`), Manage Members (`/admin/members`), Manage Trainers & Applications (`/admin/trainers`), Manage Packages (`/admin/packages`), Manage Attendance for Trainers & Members (`/admin/attendance`), Manage Equipment (`/admin/equipment`), Pay Salary (`/admin/salary`), Churn Risk & Model Retraining (`/admin/churn-risk`), Send & View Notifications (`/admin/send-notification`, `/admin/notifications`).

## Run locally (without Docker)

```bash
npm install
npm run dev
```

The Vite dev server listens on `http://localhost:3001`.

## Run with Docker Compose

From this folder (with the shared `gym-net` Docker network created):

```bash
docker compose up -d --build
```

The production bundle is built with `VITE_API_BASE_URL=http://localhost:8080` and `VITE_WS_BASE_URL=http://localhost:8080/ws`, and served by nginx on `http://localhost:3001`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (port 3001) |
| `npm run build` | Production build into `dist/` |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── components/
│   ├── analytics/    # ChurnRiskTable, PackageRecommendations
│   ├── layout/       # DashboardLayout, Navbar, Sidebar
│   └── ui/           # shadcn/ui components and SecureAvatar
├── context/          # AuthContext, NotificationContext (STOMP client), Trainer/Package/Equipment contexts
├── hooks/            # custom hooks (use-toast, use-mobile)
├── lib/              # shared helpers
├── pages/            # route-level pages (public, admin/, trainer/, member/)
├── services/         # api.ts, socket.ts, ChatService.ts, onlineStatusService.ts, analyticsService.ts, ...
└── utils/            # notificationSound and utilities
```

## Deployment

`vercel.json` is included for deploying to Vercel (and works similarly on Cloudflare Pages). Set `VITE_API_BASE_URL` (e.g. `https://your-backend-domain`) and `VITE_WS_BASE_URL` (e.g. `https://your-backend-domain/ws`) in your hosting project's environment variables before building.
