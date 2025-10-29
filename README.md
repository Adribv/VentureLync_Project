# Movie Watchlist App

A modern web application for discovering movies and managing your personal watchlist. Built with React, Vite, Tailwind CSS, Firebase, and The Movie Database (TMDB) API.

## Features

- 🔍 **Movie Search**: Search for movies using the TMDB API
- 📱 **Mobile Responsive**: Optimized for all device sizes
- 🔐 **Authentication**: User registration and login with Firebase Auth
- 📝 **Personal Watchlist**: Add and remove movies from your watchlist
- 💾 **Data Persistence**: Watchlist saved to Firebase Firestore
- ⭐ **Movie Details**: View ratings, release dates, and overviews
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **API**: The Movie Database (TMDB)
- **Icons**: Heroicons (via Tailwind)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd movie-watchlist
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Enable Firestore Database
5. Get your Firebase config

### 3. TMDB API Setup

1. Go to [TMDB API](https://www.themoviedb.org/settings/api)
2. Create an account and request an API key
3. Get your API key

### 4. Environment Configuration

Create a `.env` file in the root directory (copy from `env.example`):

```bash
cp env.example .env
```

Then fill in your actual values:

```env
VITE_FIREBASE_API_KEY=your-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_MEASUREMENT_ID=your-measurement-id
VITE_TMDB_API_KEY=your-tmdb-api-key
```

**Important:** All hardcoded credentials have been removed. The app requires environment variables to function.

### 5. Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Auth.jsx          # Authentication component
│   ├── MovieCard.jsx     # Individual movie card
│   ├── MovieSearch.jsx   # Movie search and discovery
│   ├── Navbar.jsx        # Navigation bar
│   └── Watchlist.jsx     # User's watchlist
├── firebase/
│   ├── auth.js           # Firebase authentication functions
│   ├── config.js         # Firebase configuration
│   └── firestore.js      # Firestore database functions
├── services/
│   └── tmdb.js           # TMDB API integration
├── App.jsx               # Main application component
└── main.jsx              # Application entry point
```

## Features in Detail

### Authentication
- User registration with email/password
- User login with existing credentials
- Automatic authentication state management
- Secure logout functionality

### Movie Discovery
- Search movies by title
- Browse popular movies
- Pagination support
- Movie details with ratings and overviews
- High-quality movie posters

### Watchlist Management
- Add movies to personal watchlist
- Remove movies from watchlist
- Persistent storage in Firestore
- Real-time updates across sessions

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Touch-friendly interactions
- Optimized for all screen sizes

## API Integration

### TMDB API
- Search movies endpoint
- Popular movies endpoint
- Movie image URLs
- Comprehensive movie metadata

### Firebase Services
- **Authentication**: User management
- **Firestore**: Watchlist persistence
- **Real-time**: Live data updates

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Customization

The app is highly customizable:

- **Styling**: Modify Tailwind classes in components
- **API**: Add more TMDB endpoints
- **Features**: Extend with ratings, reviews, etc.
- **UI**: Customize components and layouts

## Deployment

### Render

1. **Push your code to GitHub**
2. **Create a new Web Service on Render**
   - Connect your GitHub repository
   - Choose "Static Site" as the service type
3. **Configure Build Settings:**
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. **Add Environment Variables** in Render dashboard:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_FIREBASE_MEASUREMENT_ID`
   - `VITE_TMDB_API_KEY`
5. **Deploy!**

**Important:** All hardcoded credentials have been removed. You must set all environment variables in Render's dashboard.

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Configure redirects for SPA routing
4. Add environment variables in Netlify dashboard

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please open an issue on GitHub.