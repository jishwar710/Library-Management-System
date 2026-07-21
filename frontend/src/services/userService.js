import api from './api';

export const userService = {
  getUsers: async (params = {}) => {
    return await api.get('/auth/users', { params });
  },

  createUser: async (userData) => {
    return await api.post('/auth/users', userData);
  },

  updateUser: async (id, userData) => {
    return await api.put(`/auth/users/${id}`, userData);
  },

  deleteUser: async (id) => {
    return await api.delete(`/auth/users/${id}`);
  }
};
