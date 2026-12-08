# BuddSeek (neighbours)

An app for finding people nearby to do things with. Post an activity such as a run, a board game night or a guitar jam, and people in your area can ask to join. It runs on the web and as an Android app.

> **Status:** the project is no longer live. The hosted app and its Firebase backend have been shut down, so you need your own Firebase project to run it.

## Features

- **Nearby activities:** browse by distance, from 1 km to anywhere, in over 20 categories.
- **Join requests:** ask to join an activity, and accept or decline requests to yours.
- **Chat:** real-time messages with other users.
- **Friends, ratings and comments:** keep in touch and see who is reliable.
- **Favourites and sharing:** save activities or send a link to someone.
- **Notifications** on Android for messages and join requests.
- **Accounts:** sign in with e-mail or Google.
- **English and Polish** interface.

## Tech stack

| Layer    | Technology                                                              |
| -------- | ----------------------------------------------------------------------- |
| Frontend | Nuxt 3 (SPA), Vue 3, TypeScript, Pinia, SCSS                            |
| Backend  | Firebase (Auth, Firestore, Realtime Database, Cloud Functions, Hosting) |
| Maps     | LocationIQ (place autocomplete, static maps)                            |
| Mobile   | Capacitor (Android)                                                     |
| Tooling  | Docker, ESLint, Prettier, Husky                                         |

## How it works

- **Distance search:** Firestore narrows activities down by latitude, then the app calculates the exact distance to each one and sorts them.
- **Chat** uses the Realtime Database, while activities and profiles are in Firestore.
- **Expired activities** are closed by a Cloud Function that runs every hour.

## Project structure

```
├── pages/          # Routes: activities, chat, friends, requests, settings
├── components/     # UI: activity cards and forms, chat, location, auth
├── composables/    # Auth, offers, chats, requests, notifications
├── stores/         # Pinia store for the activity form
├── functions/      # Cloud Function that closes expired activities
└── plugins/        # Firebase, notifications, status bar
```

In the code, activities are called "offers".

## Getting started

You need Node.js 20, a [LocationIQ](https://locationiq.com) token and a Firebase project with Auth, Firestore and Realtime Database enabled. Security rules are not part of this repo, so set your own.

```bash
npm install
cp .env.example .env   # then fill in your keys
npm run dev            # http://localhost:3000
```

Or with Docker, after creating `.env`:

```bash
docker-compose up --build
```

## Deployment

Set your own project in `.firebaserc` and `firebase.json`, then:

```bash
npm run deploy
```

The native Android project is not in the repo. To create it and open it in Android Studio:

```bash
npx cap add android
npm run android
```
