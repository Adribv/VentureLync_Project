import { useState, useEffect } from 'react';
import { searchMovies, getPopularMovies } from '../services/tmdb';
import MovieCard from './MovieCard';

const MovieSearch = ({ user, watchlist, onAddToWatchlist, onRemoveFromWatchlist, loading }) => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const searchMoviesHandler = async (searchQuery, pageNum = 1) => {
    setSearchLoading(true);
    try {
      const data = searchQuery 
        ? await searchMovies(searchQuery, pageNum)
        : await getPopularMovies(pageNum);
      
      setMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
      setPage(pageNum);
    } catch (error) {
      console.error('Error searching movies:', error);
    } finally {
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    searchMoviesHandler('');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    searchMoviesHandler(query);
  };

  const isInWatchlist = (movie) => {
    return watchlist.some(item => item.movieId === movie.id);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-14 animate-fade-in text-center">
          <h1 className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-[#00BFFF] via-indigo-400 to-[#A259FF] bg-clip-text text-transparent mb-6 tracking-tight">
            Discover Movies
          </h1>
          
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-6 mb-12 max-w-6xl mx-auto w-full px-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for movies..."
              className="input-glow flex-1 px-12 py-10 text-2xl placeholder:text-gray-400 focus:ring-4 focus:ring-[#00BFFF] text-center sm:text-left w-full"
            />
            <button
              type="submit"
              disabled={searchLoading}
              className="btn-primary px-16 py-8 text-2xl font-bold hover:scale-105 transition-transform shadow-2xl whitespace-nowrap"
            >
              {searchLoading ? 'Searching...' : 'Search'}
            </button>
          </form>

          {!query && (
            <p className="text-gray-400 text-lg mb-8">Showing popular movies</p>
          )}
        </div>

        {searchLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-700 border-t-[#00BFFF]"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-4 gap-8 animate-fade-in">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onAddToWatchlist={onAddToWatchlist}
                  onRemoveFromWatchlist={onRemoveFromWatchlist}
                  isInWatchlist={isInWatchlist(movie)}
                  loading={loading}
                />
              ))}
            </div>

            {movies.length === 0 && !searchLoading && (
              <div className="text-center py-20">
                <p className="text-gray-400 text-xl">No movies found</p>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center mt-12 space-x-4">
                <button
                  onClick={() => searchMoviesHandler(query, page - 1)}
                  disabled={page <= 1}
                  className="px-6 py-3 border border-gray-600 rounded-xl hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all"
                >
                  Previous
                </button>
                <span className="px-6 py-3 text-gray-300 text-lg">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => searchMoviesHandler(query, page + 1)}
                  disabled={page >= totalPages}
                  className="px-6 py-3 border border-gray-600 rounded-xl hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MovieSearch;
