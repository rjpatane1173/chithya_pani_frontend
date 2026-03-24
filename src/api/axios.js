import axios from 'axios';

// Replace with your laptop's IP address
const BASE_URL = 'http://192.168.0.30:8000'; // Your Django server IP

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;