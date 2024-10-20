import React, { useEffect, useCallback } from 'react';
import { Linking } from 'react-native';
import { useStripe } from '@stripe/stripe-react-native';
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
  const { handleURLCallback } = useStripe();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(isAuthenticatedSelector);
  const isAccessTokenExpired = useSelector(isAccessTokenExpiredSelector);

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


  const handleDeepLink = useCallback(
    async (url) => {
      if (url) {
        const stripeHandled = await handleURLCallback(url);
        if (stripeHandled) {
          // This was a Stripe URL - you can return or add extra handling here as you see fit
          console.log({ stripeHandled, url });
        } else {
          // This was NOT a Stripe URL – handle as you normally would
          console.log({ url });
        }
      }
    },
    [handleURLCallback]
  );

  useEffect(() => {
    const getUrlAsync = async () => {
      const initialUrl = await Linking.getInitialURL();
      handleDeepLink(initialUrl);
    };

    getUrlAsync();

    const deepLinkListener = Linking.addEventListener(
      'url',
      (event) => {
        handleDeepLink(event?.url);
      }
    );

    return () => deepLinkListener.remove();
  }, [handleDeepLink]);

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
