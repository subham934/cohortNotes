import {configureStore} from '@reduxjs/toolkit';

import userReducer from '../slice/userSlice';

const userStore = configureStore({
  reducer: {
    user: userReducer,
  },
});

export default userStore;