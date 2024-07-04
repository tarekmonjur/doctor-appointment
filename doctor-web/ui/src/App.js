// src/App.js

import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Availability from './components/availability/Availability';
import Bookings from './components/bookings/Bookings';
import Profile from './components/profile/Profile';
import Logout from './components/Logout';
import LoginPage from './components/login/Login';
import Signup from './components/signup/Signup';
import ProtectedRoute from './lib/ProtectedRoute';
import GuestRoute from './lib/guestRoute';
import ForgotPassword from './components/login/ForgotPassword';
import Verify from './components/Verify';

function App() {
  return (
    <Router>
      <Routes>
        {/* <Route path="/login" element={<GuestRoute element={<LoginPage />} />} />
        <Route path="/signup" element={<GuestRoute element={<Signup />} />} /> */}
        <Route path="/login" element={<LoginPage> </LoginPage>} />
        <Route path="/signup" element={<Signup> </Signup>} />

        <Route
          path="/forgotPassword"
          element={<ForgotPassword> </ForgotPassword>}
        />

        <Route
          path="/verify"
          element={
            <ProtectedRoute>
              {' '}
              <Verify />{' '}
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Layout />}>
          <Route
            path="/availability"
            element={
              <ProtectedRoute>
                {' '}
                <Availability />{' '}
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                {' '}
                <Bookings />{' '}
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                {' '}
                <Profile />{' '}
              </ProtectedRoute>
            }
          />
          <Route
            path="/logout"
            element={<ProtectedRoute element={<Logout />} />}
          />
          <Route
            path="/"
            element={<ProtectedRoute element={<Availability />} />}
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
