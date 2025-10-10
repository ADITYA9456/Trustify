import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Pagination from '../../components/Pagination';
import RatingStars from '../../components/RatingStars';
import RatingsChart from '../../components/RatingsChart';
import { storeService } from '../../services';

const OwnerDashboard = () => {
  const [stores, setStores] = useState([]);
  const [selectedStore, setSelectedStore] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [averageRating, setAverageRating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchStores();
  }, []);

  useEffect(() => {
    if (selectedStore) {
      fetchStoreRatings();
      fetchAverageRating();
    }
  }, [selectedStore, page]);

  const fetchStores = async () => {
    try {
      const response = await storeService.getOwnedStores();
      setStores(response.data);
      if (response.data.length > 0) {
        setSelectedStore(response.data[0]);
      }
    } catch (error) {
      toast.error('Failed to fetch stores');
    } finally {
      setLoading(false);
    }
  };

  const fetchStoreRatings = async () => {
    try {
      const response = await storeService.getStoreRatings(selectedStore.id, page, 10);
      setRatings(response.data);
      setTotalPages(response.pagination.totalPages);
    } catch (error) {
      toast.error('Failed to fetch ratings');
    }
  };

  const fetchAverageRating = async () => {
    try {
      const response = await storeService.getAverageRating(selectedStore.id);
      setAverageRating(response.data);
    } catch (error) {
      toast.error('Failed to fetch average rating');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (stores.length === 0) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900 flex items-center justify-center">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        
        <motion.div 
          className="relative z-10 max-w-2xl mx-auto px-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-8xl mb-6"
          >
            🏪
          </motion.div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
            No Stores Yet
          </h1>
          <p className="text-xl text-gray-400 mb-2">You don't have any stores yet.</p>
          <p className="text-gray-500">Contact the admin to create a store for you.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/3 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-1/3 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-32">
        {/* Premium Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
            🏪 Store Owner Dashboard
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Manage your stores and view customer feedback
          </p>
        </motion.div>

        {/* Premium Store Selector */}
        <motion.div 
          className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl mb-8 p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
          
          <label className="block text-sm font-bold text-gray-300 mb-3">Select Your Store</label>
          <select
            value={selectedStore?.id}
            onChange={(e) => {
              const store = stores.find((s) => s.id === parseInt(e.target.value));
              setSelectedStore(store);
              setPage(1);
            }}
            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer font-semibold"
          >
            {stores.map((store) => (
              <option key={store.id} value={store.id}>
                🏪 {store.name}
              </option>
            ))}
          </select>
        </motion.div>

        {selectedStore && (
          <>
            {/* Store Info & Statistics Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Store Information Card */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
                
                <h2 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-4">
                  Store Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🏪</span>
                    <div>
                      <span className="block text-sm font-semibold text-gray-400">Name</span>
                      <span className="block text-lg font-bold text-white">{selectedStore.name}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📧</span>
                    <div>
                      <span className="block text-sm font-semibold text-gray-400">Email</span>
                      <span className="block text-lg font-bold text-white">{selectedStore.email}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📍</span>
                    <div>
                      <span className="block text-sm font-semibold text-gray-400">Address</span>
                      <span className="block text-lg font-bold text-white">{selectedStore.address}</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Rating Statistics Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-purple-700 to-pink-800 rounded-2xl border border-purple-500/30 shadow-2xl shadow-purple-500/20 p-6 text-white"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full -ml-20 -mb-20"></div>
                
                <div className="relative">
                  <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
                    <span className="text-3xl">⭐</span>
                    Rating Statistics
                  </h2>
                  {averageRating && (
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm opacity-90 font-semibold mb-2">Average Rating</p>
                        <div className="flex items-end gap-3">
                          <span className="text-6xl font-black">
                            {averageRating.averageRating.toFixed(1)}
                          </span>
                          <span className="text-3xl opacity-80 mb-2">/5.0</span>
                        </div>
                        <div className="mt-4">
                          <RatingStars
                            rating={Math.round(averageRating.averageRating)}
                            readOnly
                            size="w-8 h-8"
                          />
                        </div>
                      </div>
                      <div className="pt-4 border-t border-white/20">
                        <p className="text-sm opacity-90 font-semibold mb-2">Total Ratings Received</p>
                        <p className="text-5xl font-black">{averageRating.totalRatings}</p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Ratings Distribution Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-6"
            >
              <RatingsChart ratings={ratings} />
            </motion.div>

            {/* Customer Ratings List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
              
              <h2 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6">
                💬 Customer Ratings
              </h2>

              {ratings.length > 0 ? (
                <>
                  <div className="space-y-4">
                    {ratings.map((rating, index) => (
                      <motion.div
                        key={rating.id}
                        className="relative overflow-hidden bg-slate-800/50 backdrop-blur-md rounded-xl border border-slate-700/50 p-5 hover:border-blue-500/50 transition-all"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 + index * 0.05 }}
                        whileHover={{ scale: 1.01, y: -2 }}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                              {rating.user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-white text-lg">{rating.user?.name}</p>
                              <p className="text-sm text-gray-400">{rating.user?.email}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <RatingStars rating={rating.rating} readOnly size="w-5 h-5" />
                            <p className="text-xs text-gray-500 mt-2">
                              {new Date(rating.createdAt).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </p>
                          </div>
                        </div>
                        {rating.comment && (
                          <div className="mt-3 pt-3 border-t border-slate-700/50">
                            <p className="text-gray-300 leading-relaxed">{rating.comment}</p>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  <motion.div 
                    className="mt-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                  >
                    <Pagination
                      currentPage={page}
                      totalPages={totalPages}
                      onPageChange={setPage}
                    />
                  </motion.div>
                </>
              ) : (
                <motion.div 
                  className="text-center py-16"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <div className="text-7xl mb-4">⭐</div>
                  <p className="text-xl font-bold text-white mb-2">No ratings yet</p>
                  <p className="text-gray-400">This store hasn't received any ratings yet.</p>
                </motion.div>
              )}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;
