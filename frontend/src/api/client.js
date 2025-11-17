import axios from 'axios';

const API_BASE_URL = '/api';

const client = axios.create({
  baseURL: API_BASE_URL
});

// Add auth token to requests
client.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
client.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const auth = {
  login: (credentials) => client.post('/auth/login', credentials),
  register: (userData) => client.post('/auth/register', userData),
  verify: () => client.get('/auth/verify')
};

export const brokers = {
  getSupportedBrokers: () => client.get('/broker/supported'),
  connect: (brokerName, credentials) => client.post('/broker/connect', { brokerName, credentials }),
  disconnect: (brokerName) => client.post('/broker/disconnect', { brokerName }),
  getAccount: (brokerName) => client.get(`/broker/account/${brokerName}`),
  getPositions: (brokerName) => client.get(`/broker/positions/${brokerName}`),
  getOrders: (brokerName) => client.get(`/broker/orders/${brokerName}`),
  placeOrder: (brokerName, orderData) => client.post(`/broker/order/${brokerName}`, orderData),
  cancelOrder: (brokerName, orderId) => client.delete(`/broker/order/${brokerName}/${orderId}`),
  getQuote: (brokerName, symbol) => client.get(`/broker/quote/${brokerName}/${symbol}`),
  getHistoricalData: (brokerName, symbol, params) => client.get(`/broker/historical/${brokerName}/${symbol}`, { params }),
  getConnections: () => client.get('/broker/connections')
};

export const strategies = {
  getAll: () => client.get('/strategy'),
  getById: (id) => client.get(`/strategy/${id}`),
  create: (data) => client.post('/strategy', data),
  update: (id, data) => client.put(`/strategy/${id}`, data),
  delete: (id) => client.delete(`/strategy/${id}`),
  toggle: (id) => client.post(`/strategy/${id}/toggle`)
};

export const trades = {
  getAll: () => client.get('/trade'),
  getByStrategy: (strategyId) => client.get(`/trade/strategy/${strategyId}`),
  getStats: () => client.get('/trade/stats')
};

export const backtest = {
  run: (data) => client.post('/backtest/run', data),
  getAll: () => client.get('/backtest'),
  getById: (id) => client.get(`/backtest/${id}`)
};

export const market = {
  search: (query, market) => client.get('/market/search', { params: { query, market } }),
  getStatus: () => client.get('/market/status')
};

export default client;
