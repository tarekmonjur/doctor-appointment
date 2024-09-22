import React from 'react';
import { StyleSheet } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Login from './../components/auth_components/login_components/Login.js';
import Signup from './../components/auth_components/signup_components/Signup.js';
export const Stack = createStackNavigator();

const AuthNavigator = () => {
  return (
    <NavigationContainer style={Styles.container}>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Signup"
          component={Signup}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const Styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9F9F9',
  },
});

export default AuthNavigator;
