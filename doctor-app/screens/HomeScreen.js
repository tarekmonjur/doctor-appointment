import React, { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import messaging from '@react-native-firebase/messaging';
import {
  profileSelector,
  updateUserProfile,
} from './../store/slices';
import TopBar from '../components/home_components/TopBar/TopBar';
import AvailableDoctors from '../components/home_components/AvailableDoctors/AvailableDoctors';
import RenderFacts from '../components/home_components/Facts/RenderFacts';
import SpecialistsRender from '../components/home_components/Specialists/SpecialistsRender';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);

  const requestUserPermission = async () => {
    const isPermission = await messaging().hasPermission();
    if (isPermission) {
      return;
    }
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  
    if (enabled && !profile?.notification_enabled) {
      const messageToken = messaging().getToken();
      console.log('Authorization status:', authStatus, messageToken);
      const formData = new FormData();
      formData.append('notification_enabled', isNotificationEnabled);
      dispatch(updateUserProfile(formData));
    }
  };

  useEffect(() => {
    requestUserPermission();
  }, [profile]);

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
