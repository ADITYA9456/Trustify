import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const getDashboardLink = () => {
    if (user?.role === 'system_admin') return '/admin';
    if (user?.role === 'store_owner') return '/owner';
    return '/user';
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav 
        className={`max-w-7xl mx-auto transition-all duration-300 rounded-2xl overflow-hidden ${
          isScrolled 
            ? 'bg-slate-900/98 backdrop-blur-xl shadow-2xl border border-slate-700/60' 
            : 'bg-slate-900/85 backdrop-blur-lg border border-slate-800/40'
        }`}
      >
        <div className="px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section with Enhanced Design */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity"></div>
                <div className="relative px-3.5 py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl shadow-lg">
                  <span className="text-3xl">⭐</span>
                </div>
              </div>
              <div>
                <h1 
                  className="text-2xl md:text-3xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
                >
                  StoreRating
                </h1>
                <p className="text-xs text-gray-400 -mt-0.5 font-medium">Trusted Reviews Platform</p>
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center space-x-4 lg:space-x-6">
              {user ? (
                <>
                  {/* Home Button */}
                  <Link
                    to="/"
                    className="hidden md:block relative group"
                  >
                    <span 
                      className="text-gray-300 hover:text-white font-semibold text-sm lg:text-base transition-colors flex items-center gap-2"
                    >
                      <span className="text-lg">🏠</span>
                      Home
                    </span>
                    <div
                      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                    />
                  </Link>

                  <Link
                    to={getDashboardLink()}
                    className="hidden md:block relative group"
                  >
                    <span 
                      className="text-gray-300 hover:text-white font-semibold text-sm lg:text-base transition-colors flex items-center gap-2"
                    >
                      <span className="text-lg">📊</span>
                      Dashboard
                    </span>
                    <div
                      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                    />
                  </Link>

                  {/* User Info with Enhanced Design */}
                  <div className="hidden md:flex items-center space-x-3 px-4 py-2 bg-slate-800/50 rounded-xl border border-slate-700/50">
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{user.name}</p>
                      <span 
                        className="inline-block text-[10px] px-2.5 py-0.5 bg-gradient-to-r from-blue-500/30 to-indigo-500/30 text-blue-300 rounded-full border border-blue-500/40 font-semibold uppercase tracking-wider"
                      >
                        {user.role.replace('_', ' ')}
                      </span>
                    </div>
                    <div 
                      className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg border-2 border-blue-400/30"
                    >
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                  </div>

                  {/* Logout Button with Enhanced Style */}
                  <button 
                    onClick={handleLogout} 
                    className="relative px-5 py-2.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl font-bold text-sm text-white shadow-lg overflow-hidden group border border-red-500/30"
                  >
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-rose-600 to-red-600"
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      <span className="text-base">🚪</span>
                      Logout
                    </span>
                  </button>
                </>
              ) : (
                <>
                  {/* Home Button for non-logged users */}
                  <Link
                    to="/"
                    className="hidden md:block relative group"
                  >
                    <span 
                      className="text-gray-300 hover:text-white font-semibold text-sm lg:text-base transition-colors flex items-center gap-2"
                    >
                      <span className="text-lg">🏠</span>
                      Home
                    </span>
                    <div
                      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                    />
                  </Link>

                  <Link to="/login">
                    <button
                      className="px-5 lg:px-6 py-2.5 bg-slate-800/60 backdrop-blur-md border-2 border-slate-700/60 rounded-xl font-bold text-sm text-white hover:border-blue-500/50 hover:bg-slate-700/70 transition-all shadow-lg"
                    >
                      Login
                    </button>
                  </Link>
                  <Link to="/signup">
                    <button
                      className="relative px-5 lg:px-7 py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl font-bold text-sm text-white shadow-xl overflow-hidden group border border-blue-500/30"
                    >
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                      />
                      <span className="relative z-10 flex items-center gap-2">
                        <span className="text-base">✨</span>
                        Sign Up Free
                      </span>
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced Bottom gradient line with animation */}
        <div
          className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-70"
        />
      </nav>
    </div>
  );
};

export default Navbar;

