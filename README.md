# COMPA — Your Learning Partner

## Overview

COMPA is a mobile-first student learning app built with Expo, React Native, TypeScript, Expo Router, and Supabase. It complements the COMPA web prototype with a cross-platform experience for Android, iOS, and web.

Students can explore learning paths by education level, practice quizzes, browse a digital library, and sign in to their account. The Library also lets students use their phone camera to capture a study note for an on-screen preview. The photo is not uploaded or saved to the account.

The project demonstrates file-based navigation, reusable React Native components, form handling, authentication, and permission-gated access to a device feature.

**Software demo video:** https://youtu.be/XZrY4VtbfAQ


## Development Environment

- **Visual Studio Code** — code editor
- **Node.js 20+ and npm** — JavaScript runtime and package manager
- **Expo SDK 58** — cross-platform app development
- **React Native 0.88 and React 19** — mobile UI framework and library
- **TypeScript** — application language with strict type checking
- **Expo Router** — file-based navigation
- **Supabase** — authentication and backend services
- **Android Studio or Expo Go** — run on Android emulator or a physical device
- **Xcode on macOS** — required to run an iOS Simulator

## Features

- **Learning paths** — explore subjects organized by education level
- **Interactive quizzes** — answer questions and get immediate feedback
- **Digital library** — browse curated learning resources
- **Account access** — sign up, sign in, and reset a password with Supabase
- **Study-note camera capture** — take a photo and preview it while studying; camera permission is requested only when the feature is used
- **Five-tab navigation** — move between Home, Learn, Quiz, Library, and Profile

---

## Useful Websites

- [Expo Documentation](https://docs.expo.dev/versions/v58.0.0/) — Expo SDK guides and API reference
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/) — file-based app navigation
- [React Native Documentation](https://reactnative.dev/docs/getting-started) — React Native components and APIs
- [React Documentation](https://react.dev/learn) — React concepts and tutorials
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) — language and compiler reference
- [Supabase Documentation](https://supabase.com/docs) — authentication and database guides


## Future Work

- Expand the quiz question bank and library resources
- Persist study progress and study plans across sessions
- Add automated tests for key learning and account flows
- Explore an opt-in way to save study-note photos for later review

## How to Run

1. Install Node.js 20 or newer and npm.
2. From the repository root, enter the mobile app directory:

   ```powershell
   cd mobile
   ```

3. Install dependencies:

   ```powershell
   npm install
   ```

4. To enable Supabase account features, copy the example environment file and add your project URL and anon key:

   ```powershell
   Copy-Item .env.example .env
   ```

   Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in `.env`. Never put a Supabase service-role key in the mobile app. To configure the database, run `supabase\schema.sql` in the Supabase SQL editor.

5. Start the development server:

   ```powershell
   npm start
   ```

6. Scan the Expo QR code with Expo Go, or run a target directly:

   ```powershell
   npm run android
   npm run ios
   npm run web
   ```

   For a physical phone, keep it and the development computer on the same network. The iOS Simulator command requires macOS and Xcode.

### Validation

Run these commands from the `mobile` directory:

```powershell
npx tsc --noEmit
npm run lint
npx expo-doctor
```
