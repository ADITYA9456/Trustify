import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const backgroundOpacity = useTransform(scrollY, [0, 100], [0.8, 0.98]);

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
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 px-4 pt-4"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
    >
      <motion.nav 
        className={`max-w-7xl mx-auto transition-all duration-300 rounded-2xl overflow-hidden ${
          isScrolled 
            ? 'bg-slate-900/98 backdrop-blur-xl shadow-2xl border border-slate-700/60' 
            : 'bg-slate-900/85 backdrop-blur-lg border border-slate-800/40'
        }`}
        style={{ opacity: backgroundOpacity }}
      >
        <div className="px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section with Enhanced Design */}
            <Link to="/" className="flex items-center space-x-3 group">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.08, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity"></div>
                <div className="relative px-3.5 py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl shadow-lg">
                  <span className="text-3xl">⭐</span>
                </div>
              </motion.div>
              <div>
                <motion.h1 
                  className="text-2xl md:text-3xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.03 }}
                >
                  StoreRating
                </motion.h1>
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
                    <motion.span 
                      className="text-gray-300 hover:text-white font-semibold text-sm lg:text-base transition-colors flex items-center gap-2"
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="text-lg">🏠</span>
                      Home
                    </motion.span>
                    <motion.div
                      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>

                  <Link
                    to={getDashboardLink()}
                    className="hidden md:block relative group"
                  >
                    <motion.span 
                      className="text-gray-300 hover:text-white font-semibold text-sm lg:text-base transition-colors flex items-center gap-2"
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="text-lg">📊</span>
                      Dashboard
                    </motion.span>
                    <motion.div
                      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>

                  {/* User Info with Enhanced Design */}
                  <div className="hidden md:flex items-center space-x-3 px-4 py-2 bg-slate-800/50 rounded-xl border border-slate-700/50">
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{user.name}</p>
                      <motion.span 
                        className="inline-block text-[10px] px-2.5 py-0.5 bg-gradient-to-r from-blue-500/30 to-indigo-500/30 text-blue-300 rounded-full border border-blue-500/40 font-semibold uppercase tracking-wider"
                        whileHover={{ scale: 1.05, borderColor: 'rgba(59,130,246,0.6)' }}
                      >
                        {user.role.replace('_', ' ')}
                      </motion.span>
                    </div>
                    <motion.div 
                      className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg border-2 border-blue-400/30"
                      whileHover={{ scale: 1.1, rotate: 5, boxShadow: '0 0 20px rgba(59,130,246,0.6)' }}
                    >
                      {user.name?.charAt(0).toUpperCase()}
                    </motion.div>
                  </div>

                  {/* Logout Button with Enhanced Style */}
                  <motion.button 
                    onClick={handleLogout} 
                    className="relative px-5 py-2.5 bg-gradient-to-r from-red-600 to-rose-600 rounded-xl font-bold text-sm text-white shadow-lg overflow-hidden group border border-red-500/30"
                    whileHover={{ 
                      scale: 1.05, 
                      boxShadow: '0 10px 30px rgba(239,68,68,0.5)',
                      borderColor: 'rgba(239,68,68,0.6)'
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-rose-600 to-red-600"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      <span className="text-base">🚪</span>
                      Logout
                    </span>
                  </motion.button>
                </>
              ) : (
                <>
                  {/* Home Button for non-logged users */}
                  <Link
                    to="/"
                    className="hidden md:block relative group"
                  >
                    <motion.span 
                      className="text-gray-300 hover:text-white font-semibold text-sm lg:text-base transition-colors flex items-center gap-2"
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="text-lg">🏠</span>
                      Home
                    </motion.span>
                    <motion.div
                      className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>

                  <Link to="/login">
                    <motion.button
                      className="px-5 lg:px-6 py-2.5 bg-slate-800/60 backdrop-blur-md border-2 border-slate-700/60 rounded-xl font-bold text-sm text-white hover:border-blue-500/50 hover:bg-slate-700/70 transition-all shadow-lg"
                      whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 25px rgba(59,130,246,0.2)' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Login
                    </motion.button>
                  </Link>
                  <Link to="/signup">
                    <motion.button
                      className="relative px-5 lg:px-7 py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl font-bold text-sm text-white shadow-xl overflow-hidden group border border-blue-500/30"
                      whileHover={{ 
                        scale: 1.05, 
                        boxShadow: '0 15px 40px rgba(59,130,246,0.6)',
                        y: -2,
                        borderColor: 'rgba(99,102,241,0.6)'
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
                        animate={{ x: ['-200%', '200%'] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                      />
                      <span className="relative z-10 flex items-center gap-2">
                        <span className="text-base">✨</span>
                        Sign Up Free
                      </span>
                    </motion.button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced Bottom gradient line with animation */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-70"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 0.7 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />
      </motion.nav>
    </motion.div>
  );
};

export default Navbar;
