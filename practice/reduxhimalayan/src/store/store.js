import { configureStore } from '@reduxjs/toolkit';

import counterSlice from './slice/couterSlice';
import userReducer from './slice/userSlice';

export const store = configureStore({
  reducer: {
    count: counterSlice,
    user: userReducer,
  },
});
