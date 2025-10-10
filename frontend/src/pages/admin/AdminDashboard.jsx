import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Modal from '../../components/Modal';
import Pagination from '../../components/Pagination';
import { adminService, storeService, userService } from '../../services';

const AdminDashboard = () => {
  const [metrics, setMetrics] = useState(null);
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
            👑 Admin Dashboard
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Complete control and management of your platform
          </p>
        </motion.div>

        {/* Premium Tabs */}
        <motion.div 
          className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
          
          <nav className="flex space-x-2 p-2">
            {[
              { key: 'dashboard', label: 'Dashboard', icon: '📊' },
              { key: 'users', label: 'Users', icon: '👥' },
              { key: 'stores', label: 'Stores', icon: '🏪' }
            ].map((tab) => (
              <motion.button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                  activeTab === tab.key
                    ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-slate-800/50'
                }`}
                whileHover={{ scale: activeTab === tab.key ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center justify-center gap-2">
                  <span className="text-lg">{tab.icon}</span>
                  {tab.label}
                </span>
              </motion.button>
            ))}
          </nav>
        </motion.div>

        {/* Dashboard Tab - Premium Metrics Cards */}
        {activeTab === 'dashboard' && metrics && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <motion.div 
                className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl border border-blue-500/30 shadow-2xl shadow-blue-500/20 p-6"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <div className="text-4xl mb-3">👥</div>
                  <h3 className="text-lg font-bold text-white/90 mb-2">Total Users</h3>
                  <p className="text-5xl font-black text-white">{metrics.totalUsers}</p>
                </div>
              </motion.div>

              <motion.div 
                className="relative overflow-hidden bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 rounded-2xl border border-green-500/30 shadow-2xl shadow-green-500/20 p-6"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <div className="text-4xl mb-3">🏪</div>
                  <h3 className="text-lg font-bold text-white/90 mb-2">Total Stores</h3>
                  <p className="text-5xl font-black text-white">{metrics.totalStores}</p>
                </div>
              </motion.div>

              <motion.div 
                className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-purple-700 to-pink-800 rounded-2xl border border-purple-500/30 shadow-2xl shadow-purple-500/20 p-6"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <div className="text-4xl mb-3">⭐</div>
                  <h3 className="text-lg font-bold text-white/90 mb-2">Total Ratings</h3>
                  <p className="text-5xl font-black text-white">{metrics.totalRatings}</p>
                </div>
              </motion.div>
            </div>

            {/* Users by Role Card */}
            <motion.div 
              className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
              
              <h3 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6">
                Users by Role
              </h3>
              
              <div className="grid md:grid-cols-3 gap-4">
                {metrics.usersByRole.map((role, index) => (
                  <motion.div 
                    key={role.role} 
                    className="relative overflow-hidden bg-slate-800/50 backdrop-blur-md rounded-xl border border-slate-700/50 p-5 hover:border-blue-500/50 transition-all"
                    whileHover={{ scale: 1.03, y: -3 }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                  >
                    <p className="text-sm font-semibold text-gray-400 capitalize mb-2">
                      {role.role.replace('_', ' ')}
                    </p>
                    <p className="text-4xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {role.count}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Users Tab - Premium Table */}
        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {/* Header with Add Button */}
            <div className="flex justify-between items-center mb-6">
              <motion.h2 
                className="text-3xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                👥 User Management
              </motion.h2>
              <motion.button
                onClick={() => {
                  setEditingUser(null);
                  setShowUserModal(true);
                }}
                className="relative px-6 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl font-bold text-sm text-white shadow-xl overflow-hidden group border border-blue-500/30"
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: '0 10px 30px rgba(59,130,246,0.5)'
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  ➕ Add User
                </span>
              </motion.button>
            </div>

            {/* Premium Table Container */}
            <motion.div 
              className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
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
                    {users.map((user, index) => (
                      <motion.tr 
                        key={user.id}
                        className="hover:bg-slate-800/30 transition-colors"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.05 }}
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
                            <motion.button
                              onClick={() => {
                                setEditingUser(user);
                                setShowUserModal(true);
                              }}
                              className="text-blue-400 hover:text-blue-300 font-semibold text-sm transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              ✏️ Edit
                            </motion.button>
                            <motion.button
                              onClick={() => handleDeleteUser(user.id)}
                              className="text-red-400 hover:text-red-300 font-semibold text-sm transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              🗑️ Delete
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            <motion.div 
              className="mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <Pagination
                currentPage={userPage}
                totalPages={userTotalPages}
                onPageChange={setUserPage}
              />
            </motion.div>
          </motion.div>
        )}

        {/* Stores Tab - Premium Table */}
        {activeTab === 'stores' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {/* Header with Add Button */}
            <div className="flex justify-between items-center mb-6">
              <motion.h2 
                className="text-3xl font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                🏪 Store Management
              </motion.h2>
              <motion.button
                onClick={() => {
                  setEditingStore(null);
                  setShowStoreModal(true);
                }}
                className="relative px-6 py-3 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 rounded-xl font-bold text-sm text-white shadow-xl overflow-hidden group border border-green-500/30"
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: '0 10px 30px rgba(34,197,94,0.5)'
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-teal-600 via-emerald-600 to-green-600"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  ➕ Add Store
                </span>
              </motion.button>
            </div>

            {/* Premium Table Container */}
            <motion.div 
              className="relative overflow-hidden bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-700/50 shadow-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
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
                    {stores.map((store, index) => (
                      <motion.tr 
                        key={store.id}
                        className="hover:bg-slate-800/30 transition-colors"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.05 }}
                      >
                        <td className="px-6 py-4 text-sm font-medium text-white">{store.id}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-white">{store.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-400">{store.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-400 max-w-xs truncate">{store.address}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">{store.owner?.name}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <motion.button
                              onClick={() => {
                                setEditingStore(store);
                                setShowStoreModal(true);
                              }}
                              className="text-blue-400 hover:text-blue-300 font-semibold text-sm transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              ✏️ Edit
                            </motion.button>
                            <motion.button
                              onClick={() => handleDeleteStore(store.id)}
                              className="text-red-400 hover:text-red-300 font-semibold text-sm transition-colors"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              🗑️ Delete
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            <motion.div 
              className="mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <Pagination
                currentPage={storePage}
                totalPages={storeTotalPages}
                onPageChange={setStorePage}
              />
            </motion.div>
          </motion.div>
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
