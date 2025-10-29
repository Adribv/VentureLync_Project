import { useState, useEffect } from 'react';
import { onAuthChange } from './firebase/auth';
import { addToWatchlist, removeFromWatchlist, getUserWatchlist } from './firebase/firestore';
import Auth from './components/Auth';
import Navbar from './components/Navbar';
import MovieSearch from './components/MovieSearch';
import Watchlist from './components/Watchlist';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentTab, setCurrentTab] = useState('search');
  const [watchlist, setWatchlist] = useState([]);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      setUser(user);
      setLoading(false);
      if (user) {
        loadUserWatchlist(user.uid);
      } else {
        setWatchlist([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const loadUserWatchlist = async (userId) => {
    try {
      const data = await getUserWatchlist(userId);
      setWatchlist(data);
    } catch (error) {
      console.error('Error loading watchlist:', error);
    }
  };

  const handleAddToWatchlist = async (movie) => {
    if (!user) return;
    
    setActionLoading(true);
    try {
      await addToWatchlist(user.uid, movie);
      await loadUserWatchlist(user.uid);
    } catch (error) {
      console.error('Error adding to watchlist:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleRemoveFromWatchlist = async (movie) => {
    if (!user) return;
    
    setActionLoading(true);
    try {
      await removeFromWatchlist(user.uid, movie.id);
      setWatchlist(prev => prev.filter(item => item.movieId !== movie.id));
    } catch (error) {
      console.error('Error removing from watchlist:', error);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0D0D0F]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-700 border-t-[#00BFFF] mx-auto mb-4"></div>
          <p className="text-gray-300 text-lg">Loading your movie experience...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth onAuthSuccess={() => setCurrentTab('search')} />;
  }

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-white">
      <Navbar user={user} currentTab={currentTab} setCurrentTab={setCurrentTab} />
      
      {currentTab === 'search' && (
        <MovieSearch
          user={user}
          watchlist={watchlist}
          onAddToWatchlist={handleAddToWatchlist}
          onRemoveFromWatchlist={handleRemoveFromWatchlist}
          loading={actionLoading}
        />
      )}
      
      {currentTab === 'watchlist' && (
        <Watchlist
          user={user}
          onRemoveFromWatchlist={handleRemoveFromWatchlist}
        />
      )}
    </div>
  );
}

export default App;
