import axios from '../../../services/axios';

// POST methods
export const loginApi = (data) => axios.post('/auth/login', data);
export const googleLoginApi = (data) => axios.post('/auth/google-login', data);
export const registerApi = (data) => axios.post('/auth/register', data);
export const forgotPasswordApi = (data) => axios.post('/auth/forgot-password', data);
export const verifyOtpApi = (data) => axios.post('/auth/verify-otp', data);
export const resetPasswordApi = (data) => axios.post('/auth/reset-password', data);
export const logoutApi = () => axios.post('/auth/logout');

// GET methods
export const refreshTokenApi = () => axios.get('/auth/refresh');
export const getMeApi = () => axios.get('/auth/me');
