import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/v1';

// Create axios instance with credentials for cookies
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

// User API calls
export const userAPI = {
  register: (userData) => api.post('/user/register', userData),
  login: (credentials) => api.post('/user/login', credentials),
  logout: () => api.post('/user/logout'),
  refreshToken: () => api.post('/user/refresh')
};

// Driver API calls
export const driverAPI = {
  register: (driverData) => api.post('/driver/register-driver', driverData),
  login: (credentials) => api.post('/driver/login-driver', credentials),
  logout: () => api.post('/driver/logout-driver'),
  refreshToken: () => api.post('/driver/refresh-driver'),
  updateLocation: (lat, long) => api.patch('/driver/update-location', { lat, long }),
  getPendingOrders: (lat, long, range = 5000) => 
    api.get('/driver/get-pending-order', { params: { lat, long, range } }),
  acceptOrder: (OrderId) => api.post('/driver/accept-order', { OrderId }),
  updateRideStatus: (orderId, status) => 
    api.post('/driver/update-ride-status', { orderId, status })
};

// Order API calls
export const orderAPI = {
  createOrder: (orderData) => api.post('/order/create-order', orderData),
  getOrder: (orderId) => api.get(`/order/${orderId}`)
};

export default api;
