import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// const fetchData = createAsyncThunk('/fetch/getData', async () => {
//   const response = await axios.get('https://fakestoreapi.com/products');
//   return response.data;
// });

export const fetchData = createAsyncThunk('user/fetchData', async () => {
  const response = await axios.get('https://fakestoreapi.com/products');

  return response.data;
});

const userSlice = createSlice({
  name: 'user',

  initialState: {
    loading: false,
    error: null,
    data: [],
  },

  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(fetchData.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(fetchData.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });

    builder.addCase(fetchData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
  },
});

export default userSlice.reducer;
