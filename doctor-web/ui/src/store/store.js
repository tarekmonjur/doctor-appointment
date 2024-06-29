// import { combineReducers, configureStore } from '@reduxjs/toolkit';
// import { persistReducer, persistStore } from 'redux-persist';
// import { AuthSlice } from './slices/authSlice';

// const rootPersistConfig = {
//   key: 'root',
//   // storage: AsyncStorage,
//   blacklist: [AuthSlice.name],
//   // whiteList: [ContextSlice.name],
// };

// const authPersistConfig = {
//   key: 'auth',
//   // storage: AsyncStorage,
//   // whitelist: ['user', 'userDetails'],
// };

// const rootReducer = combineReducers({
//   [AuthSlice.name]: persistReducer(authPersistConfig),
// });

// const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

// export const store = configureStore({
//   reducer: persistedReducer,
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware({ serializableCheck: false }).concat([]),
//   devTools: true,
// });

// export const persistedStore = persistStore(store);

// // Infer the `RootState` and `AppDispatch` types from the store itself
// export const AppState = store.getState;
// // Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
// export const AppDispatch = store.dispatch;

import { combineReducers, configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice'; // Ensure the correct path and export

const rootReducer = combineReducers({
  auth: authReducer,
});
const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat([]),
  devTools: true,
});

export default store;

// Infer the `RootState` and `AppDispatch` types from the store itself
export const AppState = store.getState;
export const AppDispatch = store.dispatch;
