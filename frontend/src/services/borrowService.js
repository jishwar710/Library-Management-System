import api from './api';

export const borrowService = {
  getBorrowRecords: async (params = {}) => {
    return await api.get('/borrowings', { params });
  },

  issueBook: async (borrowData) => {
    return await api.post('/borrowings', borrowData);
  },

  returnBook: async (id) => {
    return await api.post(`/borrowings/${id}/return`);
  },

  deleteRecord: async (id) => {
    return await api.delete(`/borrowings/${id}`);
  }
};
