import axios from 'axios';

// Keep the access token in a Secure, HttpOnly cookie; never localStorage.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://monster-engry-drink.onrender.com/',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
  timeout: 12000,
});

export const auth = {
  signup: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  me: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};
