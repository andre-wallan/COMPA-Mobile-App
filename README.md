# COMPA Mobile

COMPA is a cross-platform student learning app built with Expo, React Native, Expo Router, and Supabase. It complements the COMPA web prototype with a mobile-first experience and access to phone features.

## Features

- Learning paths for different education levels
- Quizzes with immediate feedback
- A curated digital library
- Supabase email sign-in, account creation, and password reset
- Camera capture of study notes for an on-screen preview; photos are not uploaded or saved to an account

## Demo video

(https://youtu.be/XZrY4VtbfAQ)

## Prerequisites

- Node.js 20 or newer and npm
- Android Studio with an emulator, or Expo Go on a physical Android or iOS device
- A Supabase project for account features

## Setup

From the repository root, install the mobile app dependencies and create its local environment file:

```powershell
cd mobile
npm install
Copy-Item .env.example .env
```

Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in `mobile\.env`. Never put a Supabase service-role key in the mobile app.

To configure the database, run `mobile\supabase\schema.sql` in the Supabase SQL editor.

## Run the app

From the `mobile` directory:

```powershell
npm start
```

Then scan the Expo QR code with Expo Go, or use one of the platform commands:

```powershell
npm run android
npm run ios
npm run web
```

For a physical device, keep it and the development computer on the same network. Camera access is requested only when you tap **Take a photo** in the Library.

## Project structure

- `mobile/app/` — Expo Router screens and tab navigation
- `mobile/src/components/` — shared UI components
- `mobile/src/data/` — learning content
- `mobile/src/lib/` — Supabase client
- `mobile/src/providers/` — authentication state
- `mobile/supabase/` — database schema and migrations

Expo Router handles navigation. Supabase provides authentication and backend data; AsyncStorage persists the sign-in session. Keep React Native screens platform-compatible, and share data models or API contracts with the web prototype rather than importing Next.js server components or browser-only modules.

## Validation

Run these commands from `mobile`:

```powershell
npx tsc --noEmit
npm run lint
npx expo-doctor
```
