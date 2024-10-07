import React, { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Navigation from './navigation/Navigation';
import AuthNavigator from './navigation/AuthNavigator';
import { auth } from './utils/firebaseConfig';
import {
  isAuthenticatedSelector,
  isAccessTokenExpiredSelector,
  logout,
  refreshAuth,
} from './store/slices';
import SplashScreen from './screens/SplashScreen';

export default function Layout() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(isAuthenticatedSelector);
  const isAccessTokenExpired = useSelector(isAccessTokenExpiredSelector);
  console.log({isAuthenticated, isAccessTokenExpired});
  const refreshToken = useCallback((isAccessTokenExpired) => {
    auth.onAuthStateChanged(async (user) => {
      console.log({user});
      if (user) {
        if (isAccessTokenExpired) {
          const refreshUser = await user.getIdTokenResult(true);
          if (refreshUser?.token) {
            await dispatch(
              refreshAuth({
                accessToken: refreshUser?.token,
                expirationTime: refreshUser?.expirationTime,
                stsTokenManager: user?.stsTokenManager,
              }),
            );
          } else {
            dispatch(logout());
          }
        }
      } else {
        dispatch(logout());
      }
    });
  }, [isAccessTokenExpired]);

  useEffect(() => {
    if (isAuthenticated && isAccessTokenExpired) {
      refreshToken(isAccessTokenExpired);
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
    return <SplashScreen loading={true} />;
  }

  return <Navigation />;
}
