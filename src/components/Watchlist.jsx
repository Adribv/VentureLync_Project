import { useEffect, useState } from 'react';
import { getUserWatchlist, removeFromWatchlist } from '../firebase/firestore';
import MovieCard from './MovieCard';

const Watchlist = ({ user, onRemoveFromWatchlist }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadWatchlist();
    }
  }, [user]);

  const loadWatchlist = async () => {
    try {
      setLoading(true);
      const data = await getUserWatchlist(user.uid);
      setWatchlist(data);
    } catch (error) {
      console.error('Error loading watchlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWatchlist = async (movie) => {
    try {
      await removeFromWatchlist(user.uid, movie.id);
      setWatchlist(prev => prev.filter(item => item.movieId !== movie.id));
      onRemoveFromWatchlist(movie);
    } catch (error) {
      console.error('Error removing from watchlist:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-blue-200 border-t-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-[#00BFFF] via-indigo-400 to-[#A259FF] bg-clip-text text-transparent mb-12 text-center tracking-tight">
          My Watchlist
        </h1>
        
        {watchlist.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-[#00BFFF] to-[#A259FF] rounded-full flex items-center justify-center">
                <span className="text-4xl">🎬</span>
              </div>
              <p className="text-gray-300 text-xl mb-2">Your watchlist is empty</p>
              <p className="text-gray-400 text-lg">Start adding movies to your watchlist!</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-8 animate-fade-in">
            {watchlist.map((item) => (
              <MovieCard
                key={item.id}
                movie={{
                  id: item.movieId,
                  title: item.title,
                  poster_path: item.poster_path,
                  release_date: item.release_date,
                  vote_average: item.vote_average,
                  overview: item.overview
                }}
                onRemoveFromWatchlist={handleRemoveFromWatchlist}
                isInWatchlist={true}
                loading={false}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Watchlist;
