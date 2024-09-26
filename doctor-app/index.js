/**
 * @format
 */
import { APP_ENV } from '@env';
const __DEV__ = APP_ENV === 'development';
import React, { StrictMode, useEffect } from 'react';
import registerRootComponent from 'expo/build/launch/registerRootComponent';
import 'react-native-devsettings';
import 'react-native-devsettings/withAsyncStorage';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

// import { ANDROID_WEB_CLIENT_ID, IOS_WEB_CLIENT_ID, SPEAKN_STRIPE_PUBLISHABLE_KEY } from '@env';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';
// import { StripeProvider } from '@stripe/stripe-react-native';
import { AlertNotificationRoot } from 'react-native-alert-notification';
import { Linking, Alert } from 'react-native';
import { name as appName } from './app.json';
import App from './App';
import SplashScreen from './screens/SplashScreen';
import { persistedStore, store } from './store';

// const WEB_CLIENT_ID = Platform.OS === 'android' ? ANDROID_WEB_CLIENT_ID : IOS_WEB_CLIENT_ID;

const Root = () => {
  // useEffect(() => {
  //   GoogleSignin.configure({
  //     webClientId: WEB_CLIENT_ID,
  //     offlineAccess: true,
  //   });
  // }, []);

  useEffect(() => {
    const handleDeepLink = (url) => {
      // Parse the URL to determine navigation logic
      const route = url.replace(/.*?:\/\//g, ''); // Remove scheme
      if (route.startsWith('verify')) {
        // Logic for when the user has verified their email
        Alert.alert("Email Verified!", "You can now log in.");
      }
    };

    const getInitialURL = async () => {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        handleDeepLink(initialUrl);
      }
    };

    getInitialURL(); // Check if app opened from a link

    // Subscribe to incoming links
    const subscription = Linking.addEventListener('url', ({ url }) => handleDeepLink(url));

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <>
      <StrictMode>
        <Provider store={store}>
          <PersistGate loading={<SplashScreen />} persistor={persistedStore}>
            <AlertNotificationRoot>
              {/* <StripeProvider
                publishableKey={SPEAKN_STRIPE_PUBLISHABLE_KEY}
                urlScheme="doctorapp">
                <App />
              </StripeProvider> */}
              <App />
            </AlertNotificationRoot>
          </PersistGate>
        </Provider>
      </StrictMode>
    </>
  );
};

registerRootComponent(Root);
