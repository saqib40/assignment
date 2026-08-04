# Gig Worker Task Management App

A React Native application built with **Expo**, **Redux Toolkit**, and **Firebase** that allows users to manage their daily tasks. This project was developed as part of the **WhatBytes React Native Internship Assignment**.

---

## Features

### Authentication

- Email & Password authentication using Firebase Authentication
- Session persistence using Redux Persist
- Firestore security rules for user-specific data

### Task Management

- Create, edit and delete tasks
- Mark tasks complete or incomplete
- Priority selection (Low, Medium, High)
- Due date picker with preset shortcuts

### Filtering & Sorting

- Search by title or description
- Filter by task status
- Filter by priority
- Sort by due date, priority or creation date

### User Interface

- Built using React Native Paper (Material Design 3)
- Responsive layout for Android, iOS and Web
- Swipeable bottom navigation

### Local Development

- Firebase Emulator Suite
- Docker Compose support
- Persistent emulator data using Docker volumes

---

## Screenshots

| | |
|---|---|
| ![Sign In](screenshots/signin.jpeg) | ![Sign Up](screenshots/signup.jpeg) |
| ![Home Screen](screenshots/homescreen.jpeg) | ![Create Task](screenshots/create.jpeg) |
| ![Date Picker](screenshots/date-picker.jpeg) | ![Filter & Sort](screenshots/filter.jpeg) |
| ![Settings](screenshots/settings.jpeg) | |

---

## Getting Started

### Prerequisites

- Node.js 20+
- Yarn
- Docker Desktop

---

### Clone the Repository

```bash
git clone <repository-url>
cd assignment
yarn install
```

---

### Configure Environment

```bash
cp .env.example .env
```

Example:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=demo-api-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=demo-gig-tasker.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=demo-gig-tasker
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=demo-gig-tasker.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=000000000000
EXPO_PUBLIC_FIREBASE_APP_ID=1:000000000000:web:000000000000

EXPO_PUBLIC_USE_EMULATOR=true
EXPO_PUBLIC_EMULATOR_HOST=127.0.0.1
```

---

### Start Firebase Emulators

```bash
docker compose up -d --build
```

Available services:

- Firestore Emulator → `localhost:8080`
- Authentication Emulator → `localhost:9099`
- Emulator UI → `http://localhost:4000`

---

### Start the App

```bash
npx expo start
```

- `w` → Web
- `a` → Android
- `i` → iOS

---

### Physical Android Device

Forward the required ports:

```bash
adb reverse tcp:8081 tcp:8081
adb reverse tcp:9099 tcp:9099
adb reverse tcp:8080 tcp:8080
```

---

## Available Commands

| Command | Description |
|---------|-------------|
| `yarn start` | Start Expo |
| `yarn android` | Run Android |
| `yarn ios` | Run iOS |
| `yarn web` | Run Web |
| `yarn lint` | Run ESLint |
| `yarn typecheck` | TypeScript type checking |
| `yarn format` | Format with Prettier |

---

## Project Structure

```text
src/
├── components/
├── config/
├── hooks/
├── navigation/
├── screens/
├── services/
├── store/
├── theme/
├── types/
└── utils/
```

---

## Testing

You can verify the application by following these steps:

1. Register a new account.
2. Log in with the registered credentials.
3. Create tasks with different priorities and due dates.
4. Edit and delete existing tasks.
5. Mark tasks as complete/incomplete.
6. Filter tasks by priority and completion status.
7. Restart the Firebase emulator to verify data persistence.

---

## Screenshots

> Add screenshots here before submission.

```
screenshots/
├── login.png
├── home.png
├── create-task.png
├── filters.png
└── settings.png
```

---

## License

MIT License.