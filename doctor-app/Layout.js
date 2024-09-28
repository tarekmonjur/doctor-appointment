import React, { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Navigation from './navigation/Navigation';
import AuthNavigator from './navigation/AuthNavigator';
import { isAuthenticatedSelector, isAccessTokenExpiredSelector,userSelector,  logout, refreshAuth } from './store';
import SplashScreen from './screens/SplashScreen';

export default function Layout() {
  const dispatch = useDispatch();
  // const user = useSelector(userSelector);
  const isAuthenticated = useSelector(isAuthenticatedSelector);
  const isAccessTokenExpired = useSelector(isAccessTokenExpiredSelector);
  // console.log({user: JSON.stringify(user), isAuthenticated, isAccessTokenExpired});
  const refreshToken = useCallback(() => {
    auth.onAuthStateChanged(async (user) => {
      if (user) {
        const expirationTime = user?.stsTokenManager?.expirationTime;
        const currentTime = new Date().getTime() + 1000 * 60 * 2;

        if (currentTime >= expirationTime) {
          const refreshUser = await user.getIdTokenResult(true);
          if (refreshUser?.token) {
            dispatch(refreshAuth(refreshUser?.token));
          } else {
            dispatch(logout());
          }
        }
      } else {
        dispatch(logout());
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
    return <SplashScreen loading={true} />;
  }

  return <Navigation />;
}
