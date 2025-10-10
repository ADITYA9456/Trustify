import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await login(formData.email, formData.password);
      toast.success('Login successful!');
      
      const role = response.data.user.role;
      if (role === 'system_admin') {
        navigate('/admin');
      } else if (role === 'store_owner') {
        navigate('/owner');
      } else {
        navigate('/user');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-500/30 to-indigo-500/30 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute top-1/3 -right-40 w-96 h-96 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], x: [0, -30, 0], y: [0, 50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-0 left-1/3 w-96 h-96 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen pt-24 pb-8">
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-md w-full"
          >
            {/* Glass Morphism Card */}
            <motion.div
              className="relative bg-slate-900/70 backdrop-blur-xl border border-slate-700/60 rounded-3xl shadow-2xl overflow-hidden"
              whileHover={{ scale: 1.005 }}
              transition={{ duration: 0.3 }}
            >
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-50" />

              {/* Card Content */}
              <div className="relative p-8">
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-center mb-8"
                >
                  <motion.div
                    className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <span className="text-3xl">🔐</span>
                  </motion.div>

                  <h2 className="text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    Welcome Back
                  </h2>
                  <p className="text-gray-400 text-sm">Sign in to continue your journey</p>
                </motion.div>

                {/* Form */}
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {/* Email Field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300 hover:bg-slate-800/70"
                      placeholder="you@example.com"
                    />
                  </motion.div>

                  {/* Password Field */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                  >
                    <label htmlFor="password" className="block text-sm font-semibold text-gray-300 mb-2">
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300 hover:bg-slate-800/70"
                      placeholder="Enter your password"
                    />
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="w-full flex justify-center"
                  >
                    <motion.button
                      type="submit"
                      disabled={loading}
                      className="px-28 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 relative overflow-hidden group"
                      whileHover={{ scale: loading ? 1 : 1.02 }}
                      whileTap={{ scale: loading ? 1 : 0.98 }}
                    >
                      <motion.span
                        className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600"
                        initial={{ x: '100%' }}
                        whileHover={{ x: loading ? '100%' : '0%' }}
                        transition={{ duration: 0.3 }}
                      />
                      <span className="relative flex items-center justify-center">
                        {loading ? (
                          <>
                            <motion.span
                              className="inline-block mr-2"
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            >
                              ⏳
                            </motion.span>
                            Signing in...
                          </>
                        ) : (
                          <>
                            <span className="mr-2">🚀</span>
                            Sign In
                          </>
                        )}
                      </span>
                    </motion.button>
                  </motion.div>

                  {/* Signup Link */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="text-center"
                  >
                    <Link
                      to="/signup"
                      className="text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm font-medium inline-flex items-center group"
                    >
                      Don't have an account?
                      <motion.span className="ml-1 text-blue-400 group-hover:text-blue-300" whileHover={{ x: 5 }}>
                        Sign up →
                      </motion.span>
                    </Link>
                  </motion.div>

                  {/* Trust Badge */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="text-center pt-2"
                  >
                    <p className="text-gray-500 text-xs flex items-center justify-center">
                      <span className="mr-2">🔒</span>
                      Secure login with encrypted connection
                    </p>
                  </motion.div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Premium Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="relative z-10 mt-8"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-t border-slate-700/50 pt-6 pb-4">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Left: Logo & Copyright */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
                      <span className="text-lg">⭐</span>
                    </div>
                    <span className="font-bold text-white text-sm">StoreRating</span>
                  </div>
                  <span className="text-gray-500 text-xs">© 2025 All rights reserved</span>
                </div>

                {/* Center: Trust Badges */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="text-green-400">✓</span>
                    <span>Secure Platform</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="text-blue-400">⚡</span>
                    <span>Fast & Reliable</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="text-purple-400">🌟</span>
                    <span>Trusted by 10K+</span>
                  </div>
                </div>

                {/* Right: Links */}
                <div className="flex items-center gap-4 text-xs">
                  <Link to="/" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                    Home
                  </Link>
                  <span className="text-gray-700">|</span>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                    Privacy
                  </a>
                  <span className="text-gray-700">|</span>
                  <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                    Terms
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default Login;
