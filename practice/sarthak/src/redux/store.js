import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../slice/counterSlice.js';
import themeReducer from '../slice/themeSlice.js';

export const reduxStore = configureStore({
  reducer: {
    counter: counterReducer,
    theme: themeReducer,
  },
});
