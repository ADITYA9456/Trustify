import api from './api';

export const authService = {
  signup: async userData => {
    const response = await api.post('/api/auth/signup', userData);
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    const { user, accessToken, refreshToken } = response.data.data;

    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(user));

    return response.data;
  },

  logout: async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      await api.post('/api/auth/logout', { refreshToken });
    }

    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('accessToken');
  },
};

export const userService = {
  getProfile: async () => {
    const response = await api.get('/api/user/profile');
    return response.data;
  },

  updatePassword: async (oldPassword, newPassword) => {
    const response = await api.put('/api/user/password', { oldPassword, newPassword });
    return response.data;
  },

  getAllUsers: async (page = 1, limit = 10, search = '') => {
    const response = await api.get('/api/admin/users', {
      params: { page, limit, search },
    });
    return response.data;
  },

  createUser: async userData => {
    const response = await api.post('/api/admin/users', userData);
    return response.data;
  },

  updateUser: async (id, userData) => {
    const response = await api.put(`/api/admin/users/${id}`, userData);
    return response.data;
  },

  deleteUser: async id => {
    const response = await api.delete(`/api/admin/users/${id}`);
    return response.data;
  },
};

export const storeService = {
  getAllStores: async (page = 1, limit = 10, search = '', sortBy = 'createdAt', sortOrder = 'DESC') => {
    const response = await api.get('/api/user/stores', {
      params: { page, limit, search, sortBy, sortOrder },
    });
    return response.data;
  },

  getOwnedStores: async () => {
    const response = await api.get('/api/owner/stores');
    return response.data;
  },

  getStoreRatings: async (storeId, page = 1, limit = 10) => {
    const response = await api.get(`/api/owner/stores/${storeId}/ratings`, {
      params: { page, limit },
    });
    return response.data;
  },

  getAverageRating: async storeId => {
    const response = await api.get(`/api/owner/stores/${storeId}/average-rating`);
    return response.data;
  },

  createStore: async storeData => {
    const response = await api.post('/api/admin/stores', storeData);
    return response.data;
  },

  updateStore: async (id, storeData) => {
    const response = await api.put(`/api/admin/stores/${id}`, storeData);
    return response.data;
  },

  deleteStore: async id => {
    const response = await api.delete(`/api/admin/stores/${id}`);
    return response.data;
  },
};

export const ratingService = {
  createRating: async ratingData => {
    const response = await api.post('/api/user/ratings', ratingData);
    return response.data;
  },

  updateRating: async (id, ratingData) => {
    const response = await api.put(`/api/user/ratings/${id}`, ratingData);
    return response.data;
  },

  getUserRatings: async () => {
    const response = await api.get('/api/user/ratings');
    return response.data;
  },
};

export const adminService = {
  getDashboard: async () => {
    const response = await api.get('/api/admin/dashboard');
    return response.data;
  },
  
  getRecentActivity: async () => {
    const response = await api.get('/api/admin/recent-activity');
    return response.data;
  },
};
