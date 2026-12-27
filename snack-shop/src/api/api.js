import axios from 'axios';

const BASE_URL = 'https://6b2fda3e042ffe1cab2ff9ca.mockapi.io/project';

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const getProducts = () => api.get('/products');
export const addProduct = (data) => api.post('/products', data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export const getUsers = () => api.get('/users');
export const registerUser = (data) => api.post('/users', data);