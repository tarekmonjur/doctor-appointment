/**
 * @format
 */
import React, { StrictMode, useEffect } from 'react';
import registerRootComponent from 'expo/build/launch/registerRootComponent';

// import 'react-native-devsettings';
// import 'react-native-devsettings/withAsyncStorage';
// import 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

// import { ANDROID_WEB_CLIENT_ID, IOS_WEB_CLIENT_ID, SPEAKN_STRIPE_PUBLISHABLE_KEY } from '@env';
// import { GoogleSignin } from '@react-native-google-signin/google-signin';
// import { StripeProvider } from '@stripe/stripe-react-native';
import { AlertNotificationRoot } from 'react-native-alert-notification';

import { name as appName } from './app.json';
import App from './App';
import SplashScreen from './screens/SplashScreen';
import { persistedStore, store } from './store';

// const WEB_CLIENT_ID = Platform.OS === 'android' ? ANDROID_WEB_CLIENT_ID : IOS_WEB_CLIENT_ID;

const Root = () => {
  console.log('root.........');
  // useEffect(() => {
  //   GoogleSignin.configure({
  //     webClientId: WEB_CLIENT_ID,
  //     offlineAccess: true,
  //   });
  // }, []);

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
