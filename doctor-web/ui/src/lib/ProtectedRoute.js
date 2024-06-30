// // src/components/ProtectedRoute.js
// import Profile from '../components/profile/Profile';

// import React, { useEffect } from 'react';
// import { Navigate, Outlet } from 'react-router-dom';
// import { useSelector } from 'react-redux';

// const ProtectedRoute = ({ element }) => {
//   const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

//   useEffect(() => {
//     const authToken = localStorage.getItem('accessToken');
//     if (isAuthenticated || authToken) {
//     }
//   }, [isAuthenticated]);
//   console.log(isAuthenticated);

//   return isAuthenticated ? <element /> : <Navigate to="/login" />;
// };

// export default ProtectedRoute;

// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children }) => {
  // const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const isAuthenticated = localStorage.getItem('accessToken');

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
