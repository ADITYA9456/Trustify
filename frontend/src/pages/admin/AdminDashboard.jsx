import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Modal from '../../components/Modal';
import Pagination from '../../components/Pagination';
import { adminService, storeService, userService } from '../../services';

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [recentActivity, setRecentActivity] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  
  // Pagination states
  const [userPage, setUserPage] = useState(1);
  const [userTotalPages, setUserTotalPages] = useState(1);
  const [storePage, setStorePage] = useState(1);
  const [storeTotalPages, setStoreTotalPages] = useState(1);
  
  // Modal states
  const [showUserModal, setShowUserModal] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editingStore, setEditingStore] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  useEffect(() => {
    if (activeTab === 'users') {
      fetchUsers();
    } else if (activeTab === 'stores') {
      fetchStores();
    }
  }, [activeTab, userPage, storePage]);

  const fetchDashboard = async () => {
    try {
      const response = await adminService.getDashboard();
      setMetrics(response.data);
      
      const activityResponse = await adminService.getRecentActivity();
      setRecentActivity(activityResponse.data);
    } catch (error) {
      toast.error('Failed to fetch dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await userService.getAllUsers(userPage, 10, '');
      setUsers(response.data);
      setUserTotalPages(response.pagination.totalPages);
    } catch (error) {
      toast.error('Failed to fetch users');
    }
  };

  const fetchStores = async () => {
    try {
      const response = await storeService.getAllStores(storePage, 10, '');
      setStores(response.data);
      setStoreTotalPages(response.pagination.totalPages);
    } catch (error) {
      toast.error('Failed to fetch stores');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userService.deleteUser(userId);
        toast.success('User deleted successfully');
        fetchUsers();
      } catch (error) {
        toast.error('Failed to delete user');
      }
    }
  };

  const handleDeleteStore = async (storeId) => {
    if (window.confirm('Are you sure you want to delete this store?')) {
      try {
        await storeService.deleteStore(storeId);
        toast.success('Store deleted successfully');
        fetchStores();
      } catch (error) {
        toast.error('Failed to delete store');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-gray-900">
      {/* Background Orbs - Static */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-32">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
            👑 Admin Dashboard
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Complete control and management of your platform
          </p>
        </div>

        {/* Tabs */}
        <div className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl mb-8">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
          
          <nav className="flex space-x-2 p-2">
            {[
              { key: 'dashboard', label: 'Dashboard', icon: '📊' },
              { key: 'users', label: 'Users', icon: '👥' },
              { key: 'stores', label: 'Stores', icon: '🏪' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                  activeTab === tab.key
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <span className="text-lg">{tab.icon}</span>
                  {tab.label}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Dashboard Tab - Metrics Cards */}
        {activeTab === 'dashboard' && metrics && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl border border-blue-500/30 shadow-2xl shadow-blue-500/20 p-6 hover:scale-105 transition-transform">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <div className="text-4xl mb-3">👥</div>
                  <h3 className="text-lg font-bold text-white/90 mb-2">Total Users</h3>
                  <p className="text-5xl font-black text-white">{metrics.totalUsers}</p>
                </div>
              </div>

              <div className="relative overflow-hidden bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 rounded-2xl border border-green-500/30 shadow-2xl shadow-green-500/20 p-6 hover:scale-105 transition-transform">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <div className="text-4xl mb-3">🏪</div>
                  <h3 className="text-lg font-bold text-white/90 mb-2">Total Stores</h3>
                  <p className="text-5xl font-black text-white">{metrics.totalStores}</p>
                </div>
              </div>

              <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-purple-700 to-pink-800 rounded-2xl border border-purple-500/30 shadow-2xl shadow-purple-500/20 p-6 hover:scale-105 transition-transform">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <div className="text-4xl mb-3">⭐</div>
                  <h3 className="text-lg font-bold text-white/90 mb-2">Total Ratings</h3>
                  <p className="text-5xl font-black text-white">{metrics.totalRatings}</p>
                </div>
              </div>
            </div>

            {/* Users by Role Card */}
            <div className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
              
              <h3 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6">
                Users by Role
              </h3>
              
              <div className="grid md:grid-cols-3 gap-4">
                {metrics.usersByRole.map((role) => (
                  <div 
                    key={role.role} 
                    className="relative overflow-hidden bg-slate-800/50 backdrop-blur-md rounded-xl border border-slate-700/50 p-5 hover:border-blue-500/50 hover:scale-105 transition-all"
                  >
                    <p className="text-sm font-semibold text-gray-400 capitalize mb-2">
                      {role.role.replace('_', ' ')}
                    </p>
                    <p className="text-4xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {role.count}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity Section */}
            {recentActivity && (
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                {/* Recent Users Card */}
                <div className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
                  
                  <h3 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6">
                    Recent Users
                  </h3>
                  
                  {recentActivity.recentUsers && recentActivity.recentUsers.length > 0 ? (
                    <div className="space-y-4">
                      {recentActivity.recentUsers.map((user, index) => (
                        <div 
                          key={user.id}
                          className={`p-4 rounded-lg hover:bg-slate-800/30 transition-colors ${
                            index !== recentActivity.recentUsers.length - 1 ? 'border-b border-slate-800' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <p className="font-bold text-white text-lg">{user.name}</p>
                              <p className="text-gray-400 text-sm">{user.email}</p>
                            </div>
                            <span className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-300 rounded-full">
                              {user.role.replace('_', ' ')}
                            </span>
                          </div>
                          <p className="text-gray-500 text-sm">
                            Joined {new Date(user.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500">📭 No recent activity</p>
                    </div>
                  )}
                </div>

                {/* Recent Ratings Card */}
                <div className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
                  
                  <h3 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6">
                    Recent Ratings
                  </h3>
                  
                  {recentActivity.recentRatings && recentActivity.recentRatings.length > 0 ? (
                    <div className="space-y-4">
                      {recentActivity.recentRatings.map((rating, index) => (
                        <div 
                          key={rating.id}
                          className={`p-4 rounded-lg hover:bg-slate-800/30 transition-colors ${
                            index !== recentActivity.recentRatings.length - 1 ? 'border-b border-slate-800' : ''
                          }`}
                        >
                          <div className="mb-2">
                            <p className="text-white">
                              <span className="font-bold">{rating.user?.name || 'Unknown User'}</span>
                              {' '}rated{' '}
                              <span className="font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                                {rating.store?.name || 'Unknown Store'}
                              </span>
                            </p>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-yellow-400">⭐ {rating.rating}</span>
                          </div>
                          {rating.comment && (
                            <p className="text-gray-400 text-sm mb-2 line-clamp-2">
                              {rating.comment}
                            </p>
                          )}
                          <p className="text-gray-500 text-sm">
                            {new Date(rating.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500">📭 No recent activity</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Users Tab - Table */}
        {activeTab === 'users' && (
          <div>
            {/* Header with Add Button */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                👥 User Management
              </h2>
              <button
                onClick={() => {
                  setEditingUser(null);
                  setShowUserModal(true);
                }}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl font-bold text-sm text-white shadow-xl border border-blue-500/30 hover:scale-105 transition-transform"
              >
                <span className="flex items-center gap-2">
                  ➕ Add User
                </span>
              </button>
            </div>

            {/* Table Container */}
            <div className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Role</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {users.map((user) => (
                      <tr 
                        key={user.id}
                        className="hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-white">{user.id}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-white">{user.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-400">{user.email}</td>
                        <td className="px-6 py-4">
                          <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-300 rounded-full text-xs font-bold uppercase tracking-wider">
                            {user.role.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => {
                                setEditingUser(user);
                                setShowUserModal(true);
                              }}
                              className="text-blue-400 hover:text-blue-300 font-semibold text-sm transition-colors hover:scale-110"
                            >
                              ✏️ Edit
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className="text-red-400 hover:text-red-300 font-semibold text-sm transition-colors hover:scale-110"
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6">
              <Pagination
                currentPage={userPage}
                totalPages={userTotalPages}
                onPageChange={setUserPage}
              />
            </div>
          </div>
        )}

        {/* Stores Tab - Table */}
        {activeTab === 'stores' && (
          <div>
            {/* Header with Add Button */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                🏪 Store Management
              </h2>
              <button
                onClick={() => {
                  setEditingStore(null);
                  setShowStoreModal(true);
                }}
                className="px-6 py-3 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 rounded-xl font-bold text-sm text-white shadow-xl border border-green-500/30 hover:scale-105 transition-transform"
              >
                <span className="flex items-center gap-2">
                  ➕ Add Store
                </span>
              </button>
            </div>

            {/* Table Container */}
            <div className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Address</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Owner</th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {stores.map((store) => (
                      <tr 
                        key={store.id}
                        className="hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-white">{store.id}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-white">{store.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-400">{store.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-400 max-w-xs truncate">{store.address}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">{store.owner?.name}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => {
                                setEditingStore(store);
                                setShowStoreModal(true);
                              }}
                              className="text-blue-400 hover:text-blue-300 font-semibold text-sm transition-colors hover:scale-110"
                            >
                              ✏️ Edit
                            </button>
                            <button
                              onClick={() => handleDeleteStore(store.id)}
                              className="text-red-400 hover:text-red-300 font-semibold text-sm transition-colors hover:scale-110"
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6">
              <Pagination
                currentPage={storePage}
                totalPages={storeTotalPages}
                onPageChange={setStorePage}
              />
            </div>
          </div>
        )}
      </div>

      {/* User Modal */}
      <UserFormModal
        isOpen={showUserModal}
        onClose={() => {
          setShowUserModal(false);
          setEditingUser(null);
        }}
        user={editingUser}
        onSuccess={() => {
          fetchUsers();
          setShowUserModal(false);
          setEditingUser(null);
        }}
      />

      {/* Store Modal */}
      <StoreFormModal
        isOpen={showStoreModal}
        onClose={() => {
          setShowStoreModal(false);
          setEditingStore(null);
        }}
        store={editingStore}
        onSuccess={() => {
          fetchStores();
          setShowStoreModal(false);
          setEditingStore(null);
        }}
      />
    </div>
  );
};

// User Form Modal Component
const UserFormModal = ({ isOpen, onClose, user, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'normal_user',
    address: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        password: '',
        role: user.role,
        address: user.address || '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'normal_user',
        address: '',
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (user) {
        const updateData = { ...formData };
        delete updateData.password;
        await userService.updateUser(user.id, updateData);
        toast.success('User updated successfully');
      } else {
        await userService.createUser(formData);
        toast.success('User created successfully');
      }
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={user ? 'Edit User' : 'Add User'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        {!user && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="input-field mt-1"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700">Role</label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="input-field mt-1"
          >
            <option value="normal_user">Normal User</option>
            <option value="store_owner">Store Owner</option>
            <option value="system_admin">System Admin</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Address</label>
          <textarea
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="input-field mt-1"
            rows="3"
          />
        </div>

        <div className="flex justify-end space-x-4">
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// Store Form Modal Component
const StoreFormModal = ({ isOpen, onClose, store, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    logo_url: '',
    owner_id: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (store) {
      setFormData({
        name: store.name,
        email: store.email,
        address: store.address,
        logo_url: store.logo_url || '',
        owner_id: store.owner_id,
      });
    } else {
      setFormData({
        name: '',
        email: '',
        address: '',
        logo_url: '',
        owner_id: '',
      });
    }
  }, [store]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (store) {
        await storeService.updateStore(store.id, formData);
        toast.success('Store updated successfully');
      } else {
        await storeService.createStore(formData);
        toast.success('Store created successfully');
      }
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={store ? 'Edit Store' : 'Add Store'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Store Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Address</label>
          <textarea
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="input-field mt-1"
            rows="3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Logo URL (Optional)</label>
          <input
            type="url"
            value={formData.logo_url}
            onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Owner ID</label>
          <input
            type="number"
            required
            value={formData.owner_id}
            onChange={(e) => setFormData({ ...formData, owner_id: e.target.value })}
            className="input-field mt-1"
          />
        </div>

        <div className="flex justify-end space-x-4">
          <button type="button" onClick={onClose} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AdminDashboard;
