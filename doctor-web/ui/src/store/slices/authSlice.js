import { createSlice, createAsyncThunk, current } from '@reduxjs/toolkit';
import apiClient from '../api/api';
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import {
  signInWithEmailAndPassword,
  auth,
  signInWithCustomToken,
  signInWithPopup,
  googleProvider,
  sendEmailVerification,
} from '../../firebaseConfig';
import { APP_URL } from './../../types/const';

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

/**
 * AUTH REGISTER WITH CREDENTIALS...
 */
export const authRegister = createAsyncThunk(
  'auth/signup',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await apiClient.request({
        method: 'post',
        url: 'api/auth/register',
        data: payload,
      });

      if (response?.data?.statusCode === 409) {
        return response?.data?.data;
      }

      if (response?.data?.statusCode === 201) {
        if (response?.data?.data?.idToken) {
          const singInToken = await signInWithCustomToken(
            auth,
            response?.data?.data?.idToken,
          );

          if (singInToken?.user) {
            await sendEmailVerification(singInToken.user, {
              url: APP_URL + '/login',
            });
            return singInToken?.user;
          }
        }
      }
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

/**
 * AUTH LOGIN WITH EMAIL AND PASSWORD..
 */
export const authLogin = createAsyncThunk(
  'auth/login',
  async (payload, { rejectWithValue }) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        payload?.email,
        payload?.password,
      );
      const idToken = await userCredential.user.getIdToken();

      const response = await apiClient.request({
        method: 'post',
        url: 'api/auth/login',
        data: {
          token: idToken,
          role: payload?.role,
        },
      });

      if (response?.data?.statusCode === 200) {
        if (response?.data?.data?.idToken) {
          const singInToken = await signInWithCustomToken(
            auth,
            response?.data?.data?.idToken,
          );
          if (singInToken?.user) {
            return singInToken?.user;
          }
        }
      }
    } catch (error) {
      if (error.response) {
        // Server responded with a status other than 2xx
        return rejectWithValue(error.response.data);
      } else if (error.request) {
        // Request was made but no response received
        return rejectWithValue('No response received from server.');
      } else {
        // Something happened in setting up the request
        return rejectWithValue(error);
      }
    }
  },
);

/**
 * AUTH LOGIN WITH GOOGLE PROVIDER FIREBSAE AND NEST.JS FIREBASE-ADMIN..
 */
export const authGoogleSignIn = createAsyncThunk(
  'auth/google-signin',
  async (payload, { rejectWithValue }) => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result?.user?.getIdToken();

      const response = await apiClient.request({
        method: 'post',
        url: 'api/auth/login',
        data: {
          token,
          role: payload?.role,
          provider: 'google',
        },
      });

      if (response?.data?.statusCode === 200) {
        if (response?.data?.data?.idToken) {
          const singInToken = await signInWithCustomToken(
            auth,
            response?.data?.data?.idToken,
          );
          if (singInToken?.user) {
            return singInToken?.user;
          }
        }
      }
    } catch (error) {
      if (error.response) {
        // Server responded with a status other than 2xx
        return rejectWithValue(error.response.data);
      } else if (error.request) {
        // Request was made but no response received
        return rejectWithValue('No response received from server.');
      } else {
        // Something happened in setting up the request
        return rejectWithValue(error);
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

      if (response?.data?.data?.statusCode === 500) {
        return rejectWithValue(response?.data?.data);
      }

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
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  },
);

export const fetchUserProfile = createAsyncThunk(
  'api/profile',
  async (_, thunkAPI) => {
    const accessToken = localStorage.getItem('accessToken');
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
  providerLoading: false,
  user: null,
  error: null,
  isVerifyNeeded: false,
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

        if (action?.payload?.data?.statusCode === 500) {
          state.isAuthenticated = false;
          localStorage.removeItem('accessToken');
          return true;
        }

        if (action?.payload?.status === 200) {
          state.isAuthenticated = true;
        } else {
          state.isAuthenticated = false;
          localStorage.removeItem('accessToken');
        }
      })
      .addCase(authChecker.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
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
        }
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(authRegister.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(authRegister.fulfilled, (state, action) => {
        state.loading = false;

        if (action?.payload?.error) {
          if (action?.payload?.statusCode === 409) {
            state.error = 'Email already exists, please try with another one.';
            state.isAuthenticated = false;
            return state;
          }
        }

        if (action?.payload) {
          state.error = null;
          localStorage.setItem('accessToken', action?.payload?.accessToken);
          state.isAuthenticated = true;
          state.isVerifyNeeded = true;
        }
      })
      .addCase(authRegister.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.isVerifyNeeded = false;
        state.loading = false;
        const serverErrorObj = action;

        if (serverErrorObj?.payload?.code === 'auth/invalid-credential') {
          state.error = 'Invalid Credentials. Please try again.';
        } else if (serverErrorObj?.payload?.code === 'auth/user-not-found') {
          state.error = 'User not found. Please sign up.';
        } else if (serverErrorObj?.payload?.code === 'auth/too-many-requests') {
          state.error =
            'Too many requests and your account is suspended. Please reset your password.';
        } else if (
          serverErrorObj?.payload?.code === 'auth/network-request-failed'
        ) {
          state.error =
            'Network request failed. Please check your internet connection.';
        } else {
          state.error = 'Something went wrong. Please try again.';
        }
      })
      .addCase(authGoogleSignIn.pending, (state) => {
        state.providerLoading = true;
        state.error = null;
      })
      .addCase(authGoogleSignIn.fulfilled, (state, action) => {
        state.providerLoading = false;

        if (action?.payload) {
          localStorage.setItem('accessToken', action?.payload?.accessToken);
          state.isAuthenticated = true;
          state.error = null;
        }
      })
      .addCase(authGoogleSignIn.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.providerLoading = false;

        if (action?.type === 'auth/google-signin/rejected') {
          state.error = action.payload;
        } else {
          state.error = action.payload;
        }
      })
      .addCase(authLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(authLogin.fulfilled, (state, action) => {
        state.loading = false;

        if (action?.payload) {
          localStorage.setItem('accessToken', action?.payload?.accessToken);
          state.isAuthenticated = true;
          state.error = null;
        }
      })
      .addCase(authLogin.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.loading = false;
        const serverErrorObj = action;

        if (serverErrorObj?.payload?.code === 'auth/invalid-credential') {
          state.error = 'Invalid Credentials. Please try again.';
        } else if (serverErrorObj?.payload?.code === 'auth/user-not-found') {
          state.error = 'User not found. Please sign up.';
        } else if (serverErrorObj?.payload?.code === 'auth/too-many-requests') {
          state.error =
            'Too many requests and your account is suspended. Please reset your password.';
        } else if (
          serverErrorObj?.payload?.code === 'auth/network-request-failed'
        ) {
          state.error =
            'Network request failed. Please check your internet connection.';
        } else {
          state.error = 'Something went wrong. Please try again.';
        }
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
