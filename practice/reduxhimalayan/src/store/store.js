import { configureStore } from '@reduxjs/toolkit';

import counterSlice from './slice/couterSlice';

export const store = configureStore({
  reducer: {
    count: counterSlice,
  },
});
