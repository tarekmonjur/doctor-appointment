import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Navigation from './navigation/Navigation'; // Adjust the import path if necessary
import LoginScreen from './components/auth_components/login_components/Login';
import Signup from './components/auth_components/signup_components/Signup';
import { StyleSheet } from 'react-native';

export default function App() {
  return (
    <NavigationContainer style={Styles.container}>
      <Navigation />
    </NavigationContainer>
    // <>
    //   <Signup />
    // </>
  );
}

const Styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9F9F9',
  },
});
