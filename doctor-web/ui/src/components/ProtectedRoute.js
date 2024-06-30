// src/components/ProtectedRoute.js
import Profile from './profile/Profile';

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ element: Profile }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return isAuthenticated ? <Profile /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
