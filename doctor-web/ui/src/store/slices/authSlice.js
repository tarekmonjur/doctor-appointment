import { createSlice } from '@reduxjs/toolkit';
import apiClient from '../api/api'; // adjust the path as necessary

// Async action for signup
const authSignup = (payload) => async (dispatch) => {
  dispatch(authSignupRequest());
  try {
    const response = await apiClient.request({
      method: 'post',
      url: 'api/auth/register',
      data: payload,
    });
    dispatch(authSignupSuccess(response.data));
  } catch (error) {
    // Enhanced error logging
    if (error.response) {
      // Server responded with a status other than 2xx
      console.error(
        'Server responded with an error:',
        error.response.status,
        error.response.data,
      );
      dispatch(authSignupFailure(error.response.data));
    } else if (error.request) {
      // Request was made but no response received
      console.error('No response received:', error.request);
      dispatch(authSignupFailure('No response received from server.'));
    } else {
      // Something happened in setting up the request
      console.error('Error setting up request:', error.message);
      dispatch(authSignupFailure(error.message));
    }
  }
};


// Async action for login
const authLogin = (payload) => async (dispatch) => {
  dispatch(authLoginRequest());
  try {
    const response = await apiClient.request({
      method: 'post',
      url: 'api/auth/login',
      data: payload,
    });
    dispatch(authLoginSuccess(response.data));
  } catch (error) {
    // Enhanced error logging
    if (error.response) {
      // Server responded with a status other than 2xx
      console.error(
        'Server responded with an error:',
        error.response.status,
        error.response.data,
      );
      dispatch(authLoginFailure(error.response.data));
    } else if (error.request) {
      // Request was made but no response received
      console.error('No response received:', error.request);
      dispatch(authLoginFailure('No response received from server.'));
    } else {
      // Something happened in setting up the request
      console.error('Error setting up request:', error.message);
      dispatch(authLoginFailure(error.message));
    }
  }
};

// Initial state
const initialState = {
  loading: false,
  user: null,
  error: null,
};

// Slice
const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authSignupRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    authSignupSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.error = null;
    },
    authSignupFailure: (state, action) => {
      state.loading = false;
      state.user = null;
      state.error = action.payload;
    },
    authLoginRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    authLoginSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.error = null;
    },
    authLoginFailure: (state, action) => {
      state.loading = false;
      state.user = null;
      state.error = action.payload;
    },
  },
});

// Export actions and reducer
export const { authSignupRequest, authSignupSuccess, authSignupFailure, authLoginRequest, authLoginSuccess, authLoginFailure } =
  AuthSlice.actions;
export default AuthSlice.reducer;

// Export the async action
export { authSignup, authLogin };

// store/slices/authSlice.js

// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// export const authSignup = createAsyncThunk(
//   'auth/signup',
//   async (userData, { rejectWithValue }) => {
//     try {
//       const response = await axios.post('/api/auth/register', userData);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response.data);
//     }
//   },
// );

// const AuthSlice = createSlice({
//   name: 'auth',
//   initialState: {
//     user: null,
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(authSignup.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(authSignup.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//       })
//       .addCase(authSignup.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// // export default authSlice.reducer;

// // Export actions
// export const { authSignupRequest, authSignupSuccess, authSignupFailure } =
//   AuthSlice.actions;

// // Export reducer
// export default AuthSlice.reducer;
