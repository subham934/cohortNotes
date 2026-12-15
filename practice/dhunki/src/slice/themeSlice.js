import { createSlice } from '@reduxjs/toolkit';

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    value: 'light',
  },
  reducers: {
    changeThemeToDark: (state) => {
      state.value = 'dark';
    },
    changeThemeToLight: (state) => {
      state.value = 'light';
    },
    toggleTheme: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { changeThemeToDark, changeThemeToLight, toggleTheme } =
  themeSlice.actions;
export default themeSlice.reducer;
