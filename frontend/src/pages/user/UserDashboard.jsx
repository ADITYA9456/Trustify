import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Modal from '../../components/Modal';
import Pagination from '../../components/Pagination';
import RatingStars from '../../components/RatingStars';
import { ratingService, storeService, userService } from '../../services';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('DESC');
  const [minRating, setMinRating] = useState('');
  
  // Rating modal
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submittingRating, setSubmittingRating] = useState(false);
  
  // Password update modal
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  useEffect(() => {
    fetchStores();
  }, [page, limit, search, sortBy, sortOrder, minRating]);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const response = await storeService.getAllStores(page, limit, search, sortBy, sortOrder);
      
      // Filter by minimum rating if set
      let filteredStores = response.data;
      if (minRating) {
        // Fetch average ratings for filtering (in production, this should be done on backend)
        const storesWithRatings = await Promise.all(
          filteredStores.map(async (store) => {
            try {
              const ratingRes = await storeService.getAverageRating(store.id);
              return { ...store, averageRating: ratingRes.averageRating };
            } catch {
              return { ...store, averageRating: 0 };
            }
          })
        );
        filteredStores = storesWithRatings.filter(
          (store) => store.averageRating >= parseFloat(minRating)
        );
      }
      
      setStores(filteredStores);
      setTotalPages(response.pagination.totalPages);
      setTotalItems(response.pagination.total);
    } catch (error) {
      toast.error('Failed to fetch stores');
      setStores([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRateStore = (store) => {
    setSelectedStore(store);
    setRating(0);
    setComment('');
    setShowRatingModal(true);
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    try {
      setSubmittingRating(true);
      await ratingService.createRating({
        store_id: selectedStore.id,
        rating,
        comment,
      });
      toast.success('Rating submitted successfully');
      setShowRatingModal(false);
      fetchStores();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit rating');
    } finally {
      setSubmittingRating(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
        />
        <div
          className="absolute top-1/3 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
        <div
          className="absolute bottom-20 left-1/3 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-32">
        {/* Header Section with Premium Design */}
        <div 
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4"
        >
          <div>
            <h1 
              className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2"
            >
              🏪 Browse Stores
            </h1>
            <p 
              className="text-gray-400 text-sm md:text-base"
            >
              Discover amazing stores and share your experience
            </p>
          </div>
          
          <button 
            onClick={() => setShowPasswordModal(true)} 
            className="relative px-6 py-3 bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-xl font-bold text-sm text-white shadow-xl overflow-hidden group border border-slate-700/50"
          >
            <div
              className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"
            />
            <span className="relative z-10 flex items-center gap-2">
              🔒 Change Password
            </span>
          </button>
        </div>

        {/* Premium Filters Section */}
        <div 
          className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl mb-8 p-6"
        >
          {/* Glow Effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
          
          <h2 
            className="text-lg font-bold text-white mb-4 flex items-center gap-2"
          >
            <span className="text-xl">🔍</span>
            Search & Filter
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div
            >
              <label className="block text-sm font-semibold text-gray-300 mb-2">Search Stores</label>
              <div className="relative">
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search stores..."
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
              </div>
            </div>

            <div
            >
              <label className="block text-sm font-semibold text-gray-300 mb-2">Minimum Rating</label>
              <select
                value={minRating}
                onChange={e => setMinRating(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
              >
                <option value="">All Ratings ⭐</option>
                <option value="1">1+ Stars ⭐</option>
                <option value="2">2+ Stars ⭐⭐</option>
                <option value="3">3+ Stars ⭐⭐⭐</option>
                <option value="4">4+ Stars ⭐⭐⭐⭐</option>
                <option value="5">5 Stars ⭐⭐⭐⭐⭐</option>
              </select>
            </div>

            <div
            >
              <label className="block text-sm font-semibold text-gray-300 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
              >
                <option value="createdAt">📅 Date Created</option>
                <option value="name">🔤 Name</option>
              </select>
            </div>

            <div
            >
              <label className="block text-sm font-semibold text-gray-300 mb-2">Order</label>
              <select
                value={sortOrder}
                onChange={e => setSortOrder(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
              >
                <option value="DESC">⬇️ Descending</option>
                <option value="ASC">⬆️ Ascending</option>
              </select>
            </div>

            <div
            >
              <label className="block text-sm font-semibold text-gray-300 mb-2">Per Page</label>
              <select
                value={limit}
                onChange={e => {
                  setLimit(parseInt(e.target.value));
                  setPage(1);
                }}
                className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer"
              >
                <option value="5">5 items</option>
                <option value="10">10 items</option>
                <option value="20">20 items</option>
                <option value="50">50 items</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stores Grid Section */}
        {loading ? (
          <div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[...Array(limit)].map((_, index) => (
              <div 
                key={index} 
                className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6 animate-pulse"
              >
                <div className="bg-slate-800/50 w-full h-48 rounded-xl mb-4"></div>
                <div className="h-6 bg-slate-800/50 rounded-lg mb-2"></div>
                <div className="h-4 bg-slate-800/30 rounded-lg mb-2 w-3/4"></div>
                <div className="h-4 bg-slate-800/30 rounded-lg mb-4 w-full"></div>
                <div className="flex justify-between">
                  <div className="h-4 bg-slate-800/30 rounded-lg w-1/3"></div>
                  <div className="h-8 bg-slate-800/50 rounded-lg w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : stores.length === 0 ? (
          <div 
            className="text-center py-20 relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl"
          >
            <div
            >
              <div className="text-7xl mb-4">🏪</div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No stores found</h3>
            <p className="text-gray-400">
              {search || minRating
                ? 'Try adjusting your filters to see more results'
                : 'No stores available at the moment'}
            </p>
          </div>
        ) : (
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {stores.map((store, index) => (
              <div
                key={store.id}
                className="group"
              >
                <StoreCard
                  store={store}
                  onRate={() => handleRateStore(store)}
                />
              </div>
            ))}
          </div>
        )}

        <div 
          className="mt-10"
        >
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
            totalItems={totalItems}
            limit={limit}
          />
        </div>
      </div>

      {/* Rating Modal */}
      <Modal
        isOpen={showRatingModal}
        onClose={() => setShowRatingModal(false)}
        title={`Rate ${selectedStore?.name}`}
      >
        <div data-testid="rating-modal">
          <form onSubmit={handleSubmitRating} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Rating
              </label>
              <div className="flex justify-center">
                <RatingStars rating={rating} onRatingChange={setRating} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comment (Optional)
              </label>
              <textarea
                name="comment"
                value={comment}
                onChange={e => setComment(e.target.value)}
                className="input-field"
                rows="4"
                placeholder="Share your experience..."
              />
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => setShowRatingModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button type="submit" disabled={submittingRating} className="btn-primary">
                {submittingRating ? 'Submitting...' : 'Submit Rating'}
              </button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Password Modal */}
      <PasswordUpdateModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
      />
    </div>
  );
};

// Premium Store Card Component with Average Rating
const StoreCard = ({ store, onRate }) => {
  const [avgRating, setAvgRating] = useState(0);
  const [loadingRating, setLoadingRating] = useState(true);

  useEffect(() => {
    const fetchAvgRating = async () => {
      try {
        const response = await storeService.getAverageRating(store.id);
        setAvgRating(response.averageRating);
      } catch (error) {
        console.error('Failed to fetch rating');
      } finally {
        setLoadingRating(false);
      }
    };
    fetchAvgRating();
  }, [store.id]);

  return (
    <div
      className="group relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl hover:shadow-blue-500/20 transition-all duration-300"
      data-testid="store-card"
    >
      {/* Gradient Glow on Hover */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      
      {/* Top Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
      
      <div className="relative p-6">
        {/* Store Logo/Image */}
        {store.logo_url && (
          <div
            className="relative overflow-hidden rounded-xl mb-4 group-hover:shadow-lg transition-shadow"
          >
            <img
              src={store.logo_url}
              alt={store.name}
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
          </div>
        )}
        
        {/* Store Name with Gradient */}
        <h3 
          className="text-xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2"
        >
          {store.name}
        </h3>
        
        {/* Email with Icon */}
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
          <span className="text-blue-400">📧</span>
          <p className="truncate">{store.email}</p>
        </div>
        
        {/* Address with Icon */}
        <div className="flex items-start gap-2 text-gray-500 text-sm mb-4">
          <span className="text-purple-400 mt-0.5">📍</span>
          <p className="line-clamp-2">{store.address}</p>
        </div>

        {/* Average Rating Display */}
        <div className="flex items-center mb-4 p-3 bg-slate-800/50 rounded-xl border border-slate-700/30" data-testid="average-rating">
          {loadingRating ? (
            <div className="h-5 bg-slate-700/50 rounded w-24 animate-pulse"></div>
          ) : (
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <RatingStars rating={avgRating} readOnly size="sm" />
                <span className="text-sm font-bold text-white">
                  {avgRating > 0 ? avgRating.toFixed(1) : '0.0'}
                </span>
              </div>
              <span className="text-xs text-gray-400">
                {avgRating > 0 ? 'Average Rating' : 'No ratings yet'}
              </span>
            </div>
          )}
        </div>

        {/* Footer with Owner and Rate Button */}
        <div className="flex justify-between items-center pt-4 border-t border-slate-800/50">
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-xs">Owner:</span>
            <span className="text-white text-sm font-semibold">{store.owner?.name || 'Unknown'}</span>
          </div>
          
          <button 
            onClick={onRate} 
            className="relative px-4 py-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl font-bold text-sm text-white shadow-lg overflow-hidden group border border-blue-500/30"
          >
            <div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600"
            />
            <span className="relative z-10 flex items-center gap-1">
              ⭐ Rate
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Password Update Modal Component
const PasswordUpdateModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await userService.updatePassword(formData.oldPassword, formData.newPassword);
      toast.success('Password updated successfully');
      onClose();
      setFormData({ oldPassword: '', newPassword: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Change Password">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Old Password</label>
          <input
            type="password"
            required
            value={formData.oldPassword}
            onChange={(e) => setFormData({ ...formData, oldPassword: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            New Password (8-16 chars, 1 uppercase, 1 special)
          </label>
          <input
            type="password"
            required
            value={formData.newPassword}
            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div className="flex justify-end space-x-4">
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default UserDashboard;

