import { logout } from '../firebase/auth';

const Navbar = ({ user, currentTab, setCurrentTab }) => {
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.contains('dark');
    if (isDark) {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/80 shadow-2xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <h1 className="text-2xl font-black bg-gradient-to-r from-[#00BFFF] via-indigo-400 to-[#A259FF] bg-clip-text text-transparent animate-fade-in tracking-tight">
              Movie Watchlist
            </h1>
          </div>
          
          <div className="flex items-center space-x-1 sm:space-x-6">
            <button
              onClick={() => setCurrentTab('search')}
              className={`relative px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                currentTab === 'search'
                  ? 'text-[#00BFFF] bg-[#00BFFF]/10'
                  : 'text-gray-400 hover:text-gray-200 bg-transparent hover:bg-white/5'
              }`}
            >
              <span className="relative z-10">Discover</span>
              {currentTab === 'search' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00BFFF] to-[#A259FF] rounded-full"></div>
              )}
            </button>
            <button
              onClick={() => setCurrentTab('watchlist')}
              className={`relative px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                currentTab === 'watchlist'
                  ? 'text-[#00BFFF] bg-[#00BFFF]/10'
                  : 'text-gray-400 hover:text-gray-200 bg-transparent hover:bg-white/5'
              }`}
            >
              <span className="relative z-10">My Watchlist</span>
              {currentTab === 'watchlist' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00BFFF] to-[#A259FF] rounded-full"></div>
              )}
            </button>
            <div className="flex items-center space-x-4">
              <button 
                onClick={toggleTheme} 
                aria-label="Toggle dark mode" 
                className="px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300"
              >
                🌙
              </button>
              <span className="hidden sm:block text-sm text-gray-300 truncate max-w-[12rem] font-medium">{user?.email}</span>
              <button
                onClick={handleLogout}
                className="btn-primary px-4 py-2 text-sm"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
