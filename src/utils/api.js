import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Thêm interceptor nếu cần token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor response để handle lỗi toàn cục
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;

export const registerUser = async (data) => {
  const response = await api.post("/auth/register", data);
  return response;
};

export const activate = async (token) => {
  const response = await api.get(`/auth/activate/${token}`);
  return response;
};

export const login = async (data) => {
  const response = await api.post("/auth/login", data);
  return response;
};

export const getAllUser = async () => {
  const response = await api.get("/auth/getAllUser");
  return response;
};