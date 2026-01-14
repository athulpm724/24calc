import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Users
export const getAllUsers = () => api.get('/users');
export const createUser = (userData) => api.post('/users', userData);

// Products
export const getAllProducts = () => api.get('/products');
export const createProduct = (productData) => api.post('/products', productData);
export const updateProduct = (id, productData) => api.put(`/products/${id}`, productData);

// User Bills
export const getAllUserBills = () => api.get('/user-bills');
export const createUserBill = (billData) => api.post('/user-bills', billData);
export const updateUserBill = (id, billData) => api.put(`/user-bills/${id}`, billData);
export const deleteUserBill = (id) => api.delete(`/user-bills/${id}`);

// Total Bills
export const getAllTotalBills = () => api.get('/total-bills');
export const getTotalBillById = (id) => api.get(`/total-bills/${id}`);
export const generateTotalBill = (billData) => api.post('/total-bills', billData);
export const updateTotalBill = (id, billData) => api.put(`/total-bills/${id}`, billData);

export default api;