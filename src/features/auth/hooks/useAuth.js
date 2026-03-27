import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loginUser,
  registerUser,
  forgotPassword,
  verifyOtp,
  resetPassword,
  logoutUser,
  googleLoginUser,
  clearError,
  checkAuth,
  setInitialized,
} from '../authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, loading, error, initialized } = useSelector((state) => state.auth);

  const login = useCallback((credentials) => dispatch(loginUser(credentials)), [dispatch]);
  const googleLogin = useCallback((token) => dispatch(googleLoginUser({ token })), [dispatch]);
  const register = useCallback((userData) => dispatch(registerUser(userData)), [dispatch]);
  const forgotPass = useCallback((identifier) => dispatch(forgotPassword(identifier)), [dispatch]);
  const verifyOTP = useCallback((data) => dispatch(verifyOtp(data)), [dispatch]);
  const resetPass = useCallback((data) => dispatch(resetPassword(data)), [dispatch]);
  const logout = useCallback(() => dispatch(logoutUser()), [dispatch]);
  const clearErr = useCallback(() => dispatch(clearError()), [dispatch]);
  const checkUserAuth = useCallback(() => dispatch(checkAuth()), [dispatch]);

  return {
    user,
    loading,
    error,
    initialized,
    login,
    googleLogin,
    register,
    forgotPass,
    verifyOTP,
    resetPass,
    logout,
    clearErr,
    checkUserAuth,
    setAppInitialized: useCallback((val) => dispatch(setInitialized(val)), [dispatch]),
  };
};
