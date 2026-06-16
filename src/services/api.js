 import axios from "axios";

const API = axios.create({
  baseURL:  "https://genomelab-backend-mbv6.onrender.com/api",
});

// Attach JWT automatically if you want
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
