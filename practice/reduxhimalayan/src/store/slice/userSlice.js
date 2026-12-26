import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const fetchData = createAsyncThunk('/fetch/getData', async () => {
  const response = await axios.get('https://fakestoreapi.com/products');
  console.log(response.data[0].title);
  return response.data;
});

const userSlice = createSlice({
  name: 'user',
  initialState: {
    loading: false,
    error: false,
    data: [],
  },
  extraReducers: (builder) => {
    builder.addCase(fetchData.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(fetchData.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;
      state.data = action.payload;
    });

    builder.addCase(fetchData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
  },
});

export { fetchData };
export default userSlice.reducer;
