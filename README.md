# FitVision — Fitness Dashboard UI

A Next.js and TypeScript interface with registration/login forms, a mobile-width fitness dashboard, and reusable Radix/Tailwind components. It pairs with the [Go backend components](https://github.com/RajChodisetti/FitnessBackEnd).

## Implemented interactions

- Switch between sign-in and registration without leaving the form.
- Submit JSON to `/login` or `/register` using `NEXT_PUBLIC_API_URL`.
- Show pending, network-error, and API-error states; toggle password visibility.
- Enter the dashboard after a successful HTTP 200 response and return to sign-in on logout.
- Navigate Meals, Workouts, and Insights tabs.
- Derive remaining calories and progress from the current in-memory values.

## Engineering choices

| Choice | Purpose |
| --- | --- |
| Dedicated [`SignIn`](components/signin.tsx) component | Isolate form state, network requests, and error presentation from dashboard rendering |
| TypeScript component props | Make the login-success callback contract explicit |
| Reusable [`components/ui`](components/ui) primitives | Keep forms, cards, alerts, tabs, and buttons consistent |
| Environment-configured API origin | Connect the same UI to different development API hosts |
| Derived calorie values | Calculate net/remaining totals from the displayed inputs rather than maintaining duplicate totals |

## Preview and setup

Use a Node.js version compatible with the pinned Next.js 15.2.4 dependency.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The sign-in screen renders independently; a successful login/register response is required to enter the dashboard.

For an API running on another origin, put this in `.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8080
```

The backend snapshot currently needs a module-manifest repair and a server entry point before it can run. See its README for the exact status.

## Data and session boundaries

The meals, workout suggestions, weekly insights, health-service badges, and food-recognition percentage are **sample UI content**, not measured results or live integrations. Scan Food, Log Workout, and manual-entry controls are placeholders. Password reset currently displays a placeholder alert.

Login state lives in React memory and resets on reload. This is not persistent authentication or route authorization; the backend must enforce access separately.

## Validation

No automated test suite or test script is committed. A build can be attempted with `npm run build`, but [`next.config.mjs`](next.config.mjs) currently skips TypeScript and ESLint errors during builds, so build success alone would not establish type/lint correctness.

Suggested manual checks: switch form modes, check required fields and password visibility, observe a network failure, submit against a test API, switch dashboard tabs, and log out. These are checks to perform, not a claim that an end-to-end test run passed.

Before presenting this as a complete application, add API-contract tests, enable type/lint gates, replace sample data with persisted records, and implement the placeholder actions.
