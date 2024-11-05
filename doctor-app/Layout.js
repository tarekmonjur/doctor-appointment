import React, { useEffect, useCallback } from 'react';
import messaging from '@react-native-firebase/messaging';
import { useSelector, useDispatch } from 'react-redux';
import Navigation from './navigation/Navigation';
import AuthNavigator from './navigation/AuthNavigator';
import { auth } from './utils/firebaseConfig';
import {
  isAuthenticatedSelector,
  isAccessTokenExpiredSelector,
  logout,
  refreshAuth,
  addNotifications,
  resetNotifications,
} from './store/slices';
import {
  AppDispatch
} from './store';
import SplashScreen from './screens/SplashScreen';
import { navigate } from './navigation/navigation-ref';

messaging().getInitialNotification().then((remoteMessage) => {
  console.log('getInitialNotification---out', JSON.stringify(remoteMessage));
  if (!remoteMessage) {
    return;
  }
  AppDispatch(addNotifications(remoteMessage));
  navigate('Notifications');
});

messaging().onNotificationOpenedApp(async (remoteMessage) => {
  console.log('onNotificationOpenedApp---out', JSON.stringify(remoteMessage));
  if (!remoteMessage) {
    return;
  }
  AppDispatch(addNotifications(remoteMessage));
  navigate('Notifications');
});

messaging().setBackgroundMessageHandler(async (remoteMessage) => {
  console.log('setBackgroundMessageHandler----out', remoteMessage);
  if (!remoteMessage) {
    return;
  }
  AppDispatch(addNotifications(remoteMessage));
  navigate('Notifications');
});

export default function Layout() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(isAuthenticatedSelector);
  const isAccessTokenExpired = useSelector(isAccessTokenExpiredSelector);

  const refreshToken = useCallback((isAccessTokenExpired) => {
    auth.onAuthStateChanged(async (user) => {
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

  useEffect(() => {
    // Listen for foreground messages
    messaging().subscribeToTopic('booking').then(() => console.log('booking subscribe'));
    // dispatch(resetNotifications());

    // Listen for foreground messages
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      console.log('onMessage', JSON.stringify(remoteMessage));
      if (!remoteMessage) {
        return;
      }
      dispatch(addNotifications(remoteMessage));
    });

    return unsubscribe;
  }, []);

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
