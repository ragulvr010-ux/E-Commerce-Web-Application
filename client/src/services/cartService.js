import API from './api';

export const getCart = () => API.get('/cart');
export const updateCart = (cart) => API.put('/cart', { cart });
