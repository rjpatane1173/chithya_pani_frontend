import axios from 'axios';

// Replace with your laptop's IP address
const BASE_URL = 'https://chithya-pani-backend.onrender.com/'; // Your Django server IP

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;