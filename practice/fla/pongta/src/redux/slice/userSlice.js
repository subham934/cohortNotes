import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchUser } from '../../services/api';

const fetchUserData = createAsyncThunk('user/fetchUserData', async () => {
  const response = await fetchUser();
  return response.data;
});

const userSlice = createSlice({
  name: 'user',
  initialState: {
    data: null,
    loading: false,
    error: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserData.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export { fetchUserData };
export default userSlice.reducer;
