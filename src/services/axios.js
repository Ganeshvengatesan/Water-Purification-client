import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: true,
});

// Request interceptor
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized errors (token expired)
    // Don't refresh if it's an auth endpoint request
    const isAuthRequest = originalRequest.url && (
      originalRequest.url.includes('/auth/login') ||
      originalRequest.url.includes('/auth/register') ||
      originalRequest.url.includes('/auth/forgot-password') ||
      originalRequest.url.includes('/auth/verify-otp') ||
      originalRequest.url.includes('/auth/reset-password') ||
      originalRequest.url.includes('/auth/refresh')
    );

    if (error.response?.status === 401 && !originalRequest._retry && !isAuthRequest) {
      originalRequest._retry = true;

      try {
        const response = await axios.get('http://localhost:3000/api/auth/refresh', {
          withCredentials: true,
        });

        const { accessToken } = response.data;
        localStorage.setItem('accessToken', accessToken);

        // Update the header and retry
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return instance(originalRequest);
      } catch (refreshError) {
        // Refresh failed (e.g. refresh token expired)
        localStorage.removeItem('accessToken');
        return Promise.reject(refreshError);
      }
    }

    // Robust error message extraction
    if (error.response) {
      const data = error.response.data;

      // Handle HTML responses (server crash/error pages)
      if (typeof data === 'string' && data.includes('<!DOCTYPE html>')) {
        error.message = "Server error. Please try again later.";
      }
      // Handle JSON error messages
      else if (data && typeof data === 'object') {
        error.message = data.message || data.error || error.message;
      }
      // Handle plain string error messages
      else if (typeof data === 'string' && data.length > 0) {
        error.message = data;
      }
    } else if (error.request) {
      error.message = "No response from server. Please check your connection.";
    }

    return Promise.reject(error);
  }
);

export default instance;
