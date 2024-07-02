// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import apiClient from '../api/api'; // adjust the path as necessary

// // Async action for signup
// const authSignup = (payload) => async (dispatch) => {
//   dispatch(authSignupRequest());
//   try {
//     const response = await apiClient.request({
//       method: 'post',
//       url: 'api/auth/register',
//       data: payload,
//     });
//     dispatch(authSignupSuccess(response.data));
//   } catch (error) {
//     // Enhanced error logging
//     if (error.response) {
//       // Server responded with a status other than 2xx
//       console.error(
//         'Server responded with an error:',
//         error.response.status,
//         error.response.data,
//       );
//       dispatch(authSignupFailure(error.response.data));
//     } else if (error.request) {
//       // Request was made but no response received
//       console.error('No response received:', error.request);
//       dispatch(authSignupFailure('No response received from server.'));
//     } else {
//       // Something happened in setting up the request
//       console.error('Error setting up request:', error.message);
//       dispatch(authSignupFailure(error.message));
//     }
//   }
// };

// const authLogin = (payload) => async (dispatch) => {
//   dispatch(authLoginRequest());
//   try {
//     const response = await apiClient.request({
//       method: 'post',
//       url: 'api/auth/login',
//       data: payload,
//     });
//     dispatch(authLoginSuccess(response.data));
//   } catch (error) {
//     // Enhanced error logging
//     if (error.response) {
//       // Server responded with a status other than 2xx
//       console.error(
//         'Server responded with an error:',
//         error.response.status,
//         error.response.data,
//       );
//       dispatch(authLoginFailure(error.response.data));
//     } else if (error.request) {
//       // Request was made but no response received
//       console.error('No response received:', error.request);
//       dispatch(authLoginFailure('No response received from server.'));
//     } else {
//       // Something happened in setting up the request
//       console.error('Error setting up request:', error.message);
//       dispatch(authLoginFailure(error.message));
//     }
//   }
// };

// // Initial state
// const initialState = {
//   loading: false,
//   user: null,
//   error: null,
//   isAuthenticate: false,
// };

// // Slice
// const AuthSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     authSignupRequest: (state) => {
//       state.loading = true;
//       state.error = null;
//     },
//     authSignupSuccess: (state, action) => {
//       state.loading = false;
//       state.user = action.payload;
//       state.error = null;
//       state.isAuthenticate = true;
//     },
//     authSignupFailure: (state, action) => {
//       state.loading = false;
//       state.user = null;
//       state.error = action.payload;
//     },
//     authLoginRequest: (state) => {
//       state.loading = true;
//       state.error = null;
//     },
//     authLoginSuccess: (state, action) => {
//       state.loading = false;
//       state.user = action.payload;
//       state.error = null;
//       state.isAuthenticate = true;
//     },
//     authLoginFailure: (state, action) => {
//       state.loading = false;
//       state.user = null;
//       state.error = action.payload;
//     },
//   },
// });

// // Export actions and reducer
// export const {
//   authSignupRequest,
//   authSignupSuccess,
//   authSignupFailure,
//   authLoginRequest,
//   authLoginSuccess,
//   authLoginFailure,
// } = AuthSlice.actions;
// export default AuthSlice.reducer;

// // Export the async action
// export { authSignup, authLogin };

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../api/api'; // adjust the path as necessary
import { auth } from '../../firebaseConfig';
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';

// Async action for signup
export const authSignup = createAsyncThunk(
  'auth/signup',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.request({
        method: 'post',
        url: 'api/auth/register',
        data: payload,
      });
      return response.data;
    } catch (error) {
      if (error.response) {
        // Server responded with a status other than 2xx
        return rejectWithValue(error.response.data);
      } else if (error.request) {
        // Request was made but no response received
        return rejectWithValue('No response received from server.');
      } else {
        // Something happened in setting up the request
        return rejectWithValue(error.message);
      }
    }
  },
);

// Async action for login
export const authLogin = createAsyncThunk(
  'auth/login',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.request({
        method: 'post',
        url: 'api/auth/login',
        data: payload,
      });
      return response.data;
    } catch (error) {
      if (error.response) {
        // Server responded with a status other than 2xx
        return rejectWithValue(error.response.data);
      } else if (error.request) {
        // Request was made but no response received
        return rejectWithValue('No response received from server.');
      } else {
        // Something happened in setting up the request
        return rejectWithValue(error.message);
      }
    }
  },
);

export const authLogout = createAsyncThunk(
  'auth/logout',
  async (_, thunkAPI) => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      if (accessToken) {
        const response = await apiClient.request({
          method: 'get',
          url: 'api/user/logout',
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        return response.data;
      }

      // Handle logout specific to Google provider
      // if (provider === 'GOOGLE') {
      //   try {
      //     await GoogleSignin.revokeAccess();
      //     await GoogleSignin.signOut();
      //   } catch (error) {
      //     console.log('Google signOut Failed');
      //   }
      // }
    } catch (error) {
      console.log('Failed to logout:', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const fetchUserProfile = createAsyncThunk(
  'api/profile',
  async (_, thunkAPI) => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      if (accessToken) {
        const response = await apiClient.request({
          method: 'get',
          url: 'api/profile', // Adjust the endpoint URL according to your API
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        return response.data;
      } else {
        throw new Error('Access token not found.');
      }
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const updateUserProfile = createAsyncThunk(
  'api/profileUpdate',
  async (payload, thunkAPI) => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      console.log("MY PAYLOAD -- ", payload);
      if (accessToken) {
        const response = await apiClient.request({
          method: 'put',
          url: 'api/profile',
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${accessToken}`,
          },
          data: payload,
        });

        return response.data;
      } else {
        throw new Error('Access token not found.');
      }
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async ({ newPassword }, { rejectWithValue }) => {
    try {
      const user = auth.currentUser;
      await user.updatePassword(newPassword); // Assuming you are using Firebase Auth
      return { success: true };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const sendPasswordResetEmailRequest = createAsyncThunk(
  'auth/sendPasswordResetEmail',
  async ({ email }, { rejectWithValue }) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return { message: 'Password reset email sent successfully' };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

// Initial state
const initialState = {
  loading: false,
  user: null,
  error: null,
  isAuthenticated: false,
};

// Slice
const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
        state.isAuthenticated = true;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.payload;
      })
      .addCase(authSignup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(authSignup.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
        state.isAuthenticated = true;
      })
      .addCase(authSignup.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.payload;
      })
      .addCase(authLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(authLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
        state.isAuthenticated = true;
      })
      .addCase(authLogin.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.payload;
      })
      .addCase(authLogout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(authLogout.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
        state.isAuthenticated = false;
        // Delete the token..
        const accessToken = localStorage.getItem('accessToken');
        console.log(accessToken, 'logout successfull');
        if (accessToken) {
          localStorage.removeItem('accessToken');
        }
      })
      .addCase(authLogout.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.payload;
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Export actions and reducer
export default AuthSlice.reducer;
