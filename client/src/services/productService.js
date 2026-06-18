import API from './api';

export const fetchProducts = (params) => API.get('/products', { params });
export const searchProducts = (params) => API.get('/products/search', { params });
export const fetchProduct = (id) => API.get(`/products/${id}`);
export const createProduct = (data) => API.post('/products', data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);
