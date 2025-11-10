import axios from "axios";

const API_URL = "http://localhost:3001";

export const getProducts = () => axios.get(`${API_URL}/products`);
export const getProductById = (id) => axios.get(`${API_URL}/products/${id}`);
export const getCart = () => axios.get(`${API_URL}/cart`);
export const addToCart = (item) => axios.post(`${API_URL}/cart`, item);
export const updateCartItem = (id, item) => axios.put(`${API_URL}/cart/${id}`, item);
export const removeFromCart = (id) => axios.delete(`${API_URL}/cart/${id}`);
export const clearCart = () => {
  return getCart().then((response) => {
    const deletePromises = response.data.map((item) => removeFromCart(item.id));
    return Promise.all(deletePromises);
  });
};

// Auth APIs
export const login = (credentials) => axios.post(`${API_URL}/login`, credentials);
export const register = (userData) => axios.post(`${API_URL}/register`, userData);
export const getUsers = () => axios.get(`${API_URL}/users`);
export const getUserByEmail = (email) => 
  axios.get(`${API_URL}/users?email=${email}`);

// Order APIs
export const getOrders = () => axios.get(`${API_URL}/orders`);
export const createOrder = (order) => axios.post(`${API_URL}/orders`, order);
export const getOrderById = (id) => axios.get(`${API_URL}/orders/${id}`);
export const updateOrderStatus = (id, status) => 
  axios.patch(`${API_URL}/orders/${id}`, { status });

// Product stock APIs
export const updateProductStock = (id, stock) => 
  axios.patch(`${API_URL}/products/${id}`, { stock });

