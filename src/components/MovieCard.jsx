import { getMovieImageUrl } from '../services/tmdb';
import { motion } from 'framer-motion';

const MovieCard = ({ movie, onAddToWatchlist, onRemoveFromWatchlist, isInWatchlist, loading }) => {
  return (
    <motion.div
      className="group card-glass text-white hover:shadow-2xl transition-all duration-300 overflow-hidden relative z-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ scale: 1.02, y: -4 }}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-t-2xl">
        <img
          src={getMovieImageUrl(movie.poster_path)}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.src = '/placeholder-movie.jpg';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          ⭐ {movie.vote_average?.toFixed(1) || 'N/A'}
        </div>
        <div className="pointer-events-none absolute top-0 left-[-100%] h-full w-1/3 opacity-0 group-hover:opacity-30 bg-gradient-to-r from-transparent via-white to-transparent animate-shine" />
      </div>
      
      <div className="p-6 relative z-20">
        <h3 className="font-bold text-xl mb-3 line-clamp-2 text-white group-hover:text-[#00BFFF] transition-colors duration-300">
          {movie.title}
        </h3>
        <p className="text-gray-300 text-base mb-4 font-medium">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </p>
        <p className="text-gray-400 text-sm line-clamp-2 mb-6 leading-relaxed">
          {movie.overview || 'No overview available'}
        </p>
        
        <button
          onClick={() => isInWatchlist ? onRemoveFromWatchlist(movie) : onAddToWatchlist(movie)}
          disabled={loading}
          className={`w-full py-4 px-6 rounded-xl text-base font-extrabold transition-colors duration-150 shadow-lg relative z-50 ${
            isInWatchlist
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'btn-primary text-white'
          } disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          {loading ? 'Loading...' : (isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist')}
        </button>
      </div>
    </motion.div>
  );
};

export default MovieCard;
