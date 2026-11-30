# React + Firebase Expense Tracker

A personal expense and income tracking web application built with React, Vite, and Firebase. Users can sign in with their Google account, record income and expense transactions in real time, and automatically track their net balance.

## Features

* **Google Authentication:** Secure one-click sign-in and sign-out powered by Firebase Auth.
* **Real-Time Database:** Instant transaction syncing across sessions using Cloud Firestore (`onSnapshot`).
* **Live Balance & Summary:** Automatically calculates total balance, total income, and total expenses as transactions are added.
* **User-Specific Data:** Filters transactions by the authenticated user's ID so each user sees only their own financial records.

## Tech Stack

* **Frontend:** React, React Router DOM, CSS
* **Build Tool:** Vite
* **Backend & Hosting:** Firebase Authentication, Cloud Firestore, Firebase Hosting

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com
cd react-firebase-expense-tracker
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Firebase
1. Create a project in the [Firebase Console](https://google.com).
2. Enable **Authentication** (Google sign-in provider) and **Cloud Firestore**.
3. Replace the configuration object in `src/config/firebase-config.js` with your own Firebase project credentials:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4. Run locally
```bash
npm run dev
```

## Project Structure

```text
src/
├── config/
│   └── firebase-config.js       # Firebase initialization, Auth, and Firestore exports
├── hooks/
│   ├── useAddTransaction.js     # Adds new transactions to Firestore
│   ├── useGetTransactions.js    # Real-time listener & balance calculations
│   └── useGetUserInfo.js        # Retrieves authenticated user info from localStorage
├── pages/
│   ├── auth/                    # Google Sign-In page
│   └── expense-tracker/         # Main dashboard, form, and transaction list
├── App.jsx                      # Client-side routing
└── main.jsx                     # App entry point
```

## Deployment

Build and deploy the app to Firebase Hosting:
```bash
npm run build
firebase deploy
```
