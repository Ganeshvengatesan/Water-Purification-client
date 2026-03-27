import React from 'react';
import { Route, Routes } from 'react-router-dom';

import Home from '../pages/Home';
import AboutUsPage from '../pages/AboutUs';
import Profile from '../pages/Profile';
import Contact from '../pages/Contact';
import ProductPage from '../features/product/pages/ProductPage';
import ProductDetails from '../features/product/pages/ProductDetails';
import Cart from '../features/cart/pages/CartPage';
import CheckoutPages from '../features/checkout/pages/CheckoutPages';
import OrderTrack from '../features/OrderTracking';
import Login from '../features/auth/pages/Login';
import SignUp from '../features/auth/pages/SignUp';
import ForgetPassword from '../features/auth/pages/ForgetPassword';
import VerifyOtp from '../features/auth/pages/VerifyOtp';
import ResetPassword from '../features/auth/pages/ResetPassword';

const AppRouter = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUsPage />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='/checkout' element={<CheckoutPages />} />
      <Route path='orders' element={<OrderTrack />} />

      {/* Auth Pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/forgot-password" element={<ForgetPassword />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="/reset-password" element={<ResetPassword />} />
    </Routes>
  );
};

export default AppRouter;
