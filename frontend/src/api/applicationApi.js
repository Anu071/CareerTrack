
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080/api'
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    console.log('JWT token found:', Boolean(token));

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
