# Fitness App Frontend

A modern React/Next.js frontend application for the Fitness App, built with TypeScript and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 15.2.4
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Form Handling**: React Hook Form + Zod
- **Theme**: next-themes for dark/light mode support

## Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

## Installation

1. Clone this repository:
```bash
git clone <repository-url>
cd fitness-app-frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

## Development

Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

Build the application:
```bash
npm run build
npm run start
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
├── app/                    # Next.js app directory
├── components/             # Reusable UI components
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── public/                 # Static assets
└── styles/                 # Global styles
```

## Backend Connection

This frontend connects to the Fitness App Backend API running on `http://localhost:8080`. Make sure the backend is running before testing the frontend functionality.

## Environment Variables

Create a `.env.local` file for environment-specific configurations:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```