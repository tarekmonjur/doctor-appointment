import { createSlice, createAsyncThunk, current } from '@reduxjs/toolkit';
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

export const authChecker = createAsyncThunk(
  'auth/checker',
  async (_, { rejectWithValue }) => {
    const accessToken = localStorage.getItem('accessToken');
    try {
      const response = await apiClient.request({
        method: 'get',
        url: 'api/user/auth-check',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      return response;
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

export const userVerification = createAsyncThunk(
  'user/verify',
  async (_, { rejectWithValue }) => {
    const accessToken = localStorage.getItem('accessToken');
    try {
      const responded = await apiClient.request({
        method: 'post',
        url: 'api/user/verify-user',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      return responded;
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
    const accessToken = localStorage.getItem('accessToken');
    try {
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
    const accessToken = localStorage.getItem('accessToken');
    console.log('ACCESS TOKEN HERE - ', accessToken);
    try {
      if (accessToken) {
        const response = await apiClient.request({
          method: 'get',
          url: 'api/profile',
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
    const accessToken = localStorage.getItem('accessToken');
    try {
      if (accessToken) {
        const response = await apiClient.request({
          method: 'put',
          url: 'api/profile',
          data: payload,
          headers: {
            'Content-Type': 'multipart/form-data',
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
  isAuthenticated: localStorage.getItem('accessToken') ? true : false,
};

// Slice
const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(authChecker.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(authChecker.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        if (action?.payload?.status === 200) {
          state.isAuthenticated = true;
        } else {
          state.isAuthenticated = false;
          localStorage.removeItem('accessToken');
        }
      })
      .addCase(authChecker.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.error = action.payload;
      })
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;

        if (action?.payload?.statusCode === 200) {
          state.user = action?.payload?.data;
          state.error = null;
          state.isAuthenticated = true;
          console.log('FETCHED HERE -- ', action?.payload?.data);
        }
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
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
        // Delete the token..
        const accessToken = localStorage.getItem('accessToken');
        if (accessToken) {
          localStorage.removeItem('accessToken');
          state.isAuthenticated = false;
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
        const placeholderData = current(state.user);
        const actionData = action?.payload?.data;
        state.loading = false;
        state.user = { ...placeholderData, ...actionData };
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
      })
      .addCase(userVerification.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userVerification.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(userVerification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// Export actions and reducer
export default AuthSlice.reducer;
