import React, { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import { profileSelector, updateUserProfile } from './../store/slices';
import TopBar from '../components/home_components/TopBar/TopBar';
import AvailableDoctors from '../components/home_components/AvailableDoctors/AvailableDoctors';
import RenderFacts from '../components/home_components/Facts/RenderFacts';
import SpecialistsRender from '../components/home_components/Specialists/SpecialistsRender';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);

  const requestUserNotificationPermission = async () => {
    try {
      const isPermission = await messaging().hasPermission();
      if (isPermission) {
        return;
      }
      const permissionStatus = await messaging().requestPermission();
      const enabledPermission =
      permissionStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      permissionStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabledPermission && !profile?.notification_enabled) {
        if(!messaging().isDeviceRegisteredForRemoteMessages) {
          await messaging().registerDeviceForRemoteMessages();
        }
        const messageToken = await messaging().getToken();
        const formData = new FormData();
        formData.append('notification_enabled', true);
        formData.append('notification_tokens', messageToken);
        dispatch(updateUserProfile(formData));
      }
    } catch (err) {
      console.warn('notification permission error', err);
    }
  };

  useEffect(() => {
    requestUserNotificationPermission();

    // Listen for foreground messages
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      console.log('A new FCM message arrived!', JSON.stringify(remoteMessage));
    });

    // Listen for background messages
    messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      console.log('Message handled in the background!', remoteMessage);

      // You can store this background notification like in the foreground
      // Save to AsyncStorage or other persistence method
    });

    // return () => {
    //   // Unsubscribe when not needed
    //   unsubscribe();
    // };
  }, []);

  return (
    <ScrollView contentContainerStyle={homeStyles.container}>
      <TopBar navigation={navigation} />
      <RenderFacts />
      <SpecialistsRender />
      <AvailableDoctors />
    </ScrollView>
  );
};

export default HomeScreen;

const homeStyles = StyleSheet.create({
  container: {
    flexGrow: 1, // Use flexGrow instead of flex to ensure the ScrollView fills the screen
    backgroundColor: '#F9F9F9',
  },
  content: {
    padding: 20,
  },
});
