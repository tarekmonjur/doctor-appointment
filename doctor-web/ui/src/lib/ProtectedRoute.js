import React, { useEffect } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { authChecker, authLogout } from '../store/slices/authSlice';
import { unwrapResult } from '@reduxjs/toolkit';

const ProtectedRoute = ({ children }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
      dispatch(authChecker());
  }, [dispatch]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // useEffect(() => {
  //   (async () => {
  //     unwrapResult(await dispatch(authChecker()));
  //     // if (isAuthenticated) {
  //     //   try {
  //     //     const response = unwrapResult(await dispatch(authChecker()));
  //     //     if (response.status !== 200) {
  //     //       unwrapResult(await dispatch(auathLogout()));
  //     //       // navigate('/login', { replace: true });
  //     //     }
  //     //   } catch (error) {
  //     //     // unwrapResult(await dispatch(authLogout()));
  //     //     // navigate('/login', { replace: true });
  //     //   }
  //     // }
  //   })();
  // }, []);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
