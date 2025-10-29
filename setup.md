# Quick Setup Guide

## 1. Get API Keys

### Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Enable Firestore Database
5. Copy your Firebase config

### TMDB API Setup
1. Go to [TMDB API](https://www.themoviedb.org/settings/api)
2. Create an account
3. Request an API key
4. Copy your API key

## 2. Configure the App

### Option 1: Environment Variables (Recommended)
Create a `.env` file in the root directory:
```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=AIzaSyAsYbBdYswb7UDHjZEYnnHGywEJb64OrWQ
VITE_FIREBASE_AUTH_DOMAIN=task-app-b2ece.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=task-app-b2ece
VITE_FIREBASE_STORAGE_BUCKET=task-app-b2ece.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=129906385
VITE_FIREBASE_APP_ID=1:129906385:web:c49bd1af77ca4d031177f0
VITE_FIREBASE_MEASUREMENT_ID=G-5LD6EMNVXB

# TMDB API Configuration
VITE_TMDB_API_KEY=your-tmdb-api-key
```

### Option 2: Direct Configuration
The app is already configured with your Firebase credentials as fallbacks. You only need to add your TMDB API key to the `.env` file or update `src/services/tmdb.js`.

## 3. Run the App

```bash
npm run dev
```

Visit `http://localhost:5173` to see your app!

## 4. Test the Features

1. **Sign up** with a new account
2. **Search for movies** using the search bar
3. **Add movies** to your watchlist
4. **View your watchlist** in the "My Watchlist" tab
5. **Remove movies** from your watchlist

## Troubleshooting

- Make sure both Firebase and TMDB API keys are correctly configured
- Check the browser console for any error messages
- Ensure Firebase Authentication and Firestore are enabled in your Firebase project
