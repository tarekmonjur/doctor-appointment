import React, { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Navigation from './navigation/Navigation';
import AuthNavigator from './navigation/AuthNavigator';
import { isAuthenticatedSelector, isAccessTokenExpiredSelector } from './store';

export default function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(isAuthenticatedSelector);
  const isAccessTokenExpired = useSelector(isAccessTokenExpiredSelector);

  const refreshToken = useCallback(() => {
    auth.onAuthStateChanged(async (user) => {
      if (user) {
        const expirationTime = user?.stsTokenManager?.expirationTime;
        const currentTime = new Date().getTime() + 1000 * 60 * 2;

        if (currentTime >= expirationTime) {
          user
            .getIdTokenResult(true) // Force refresh token
            .then((refreshUser) => {
              // Handle your refreshed token
              localStorage.setItem('accessToken', refreshUser?.token);
            })
            .catch((error) => {
              console.error('Error refreshing token: ', error);
            });
        }
      } else {
        console.log('remove user');
        localStorage.removeItem('accessToken');
      }
    });
  }, []);

  useEffect(() => {
    if (isAuthenticated && isAccessTokenExpired) {
      refreshToken();
    }
  }, [isAuthenticated, refreshToken]);

  if (!isAuthenticated) {
    return (
      <>
        <AuthNavigator />
      </>
    );
  }

  if (isAccessTokenExpired) {
    return <SplashScreen />;
  }

  return <Navigation />;
}
