import api from './api';

export const bookService = {
  getBooks: async (params = {}) => {
    return await api.get('/books', { params });
  },

  getBookById: async (id) => {
    return await api.get(`/books/${id}`);
  },

  createBook: async (bookData) => {
    return await api.post('/books', bookData);
  },

  updateBook: async (id, bookData) => {
    return await api.put(`/books/${id}`, bookData);
  },

  deleteBook: async (id) => {
    return await api.delete(`/books/${id}`);
  }
};
