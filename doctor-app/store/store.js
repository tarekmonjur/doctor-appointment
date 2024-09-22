import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import authReducer from './slices';
import { AuthSlice, AvailabilitySlice, BookingsSlice, ServiceSlice } from './slices';

const rootPersistConfig = {
  key: 'root',
  storage: AsyncStorage,
  blacklist: [AuthSlice.name],
  whiteList: [],
};

const rootReducer = combineReducers({
  [AuthSlice.name]: authReducer,
  [AvailabilitySlice.reducerPath]: AvailabilitySlice.reducer,
  [BookingsSlice.reducerPath]: BookingsSlice.reducer,
  [ServiceSlice.reducerPath]: ServiceSlice.reducer,
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat([
      AvailabilitySlice.middleware,
      BookingsSlice.middleware,
      ServiceSlice.middleware,
    ]),
  devTools: process.env.NODE_ENV === 'development' ? true : false,
});

const persistedStore = persistStore(store);
export default persistedStore;

// Infer the `RootState` and `AppDispatch` types from the store itself
export const AppState = store.getState;
export const AppDispatch = store.dispatch;
