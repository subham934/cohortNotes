import { createSlice } from '@reduxjs/toolkit';



const themeSlice = createSlice({
  name: 'theme',
  initialState:{
    value: "light"
  },
  reducers: {
    changeThemeToLight: (state) => {
      state.value ="light";
    },

    changeThemeToDark: (state) => {
      state.value = "dark";
    },

    changeThemeToBrown: (state, action)=>{
        state.value = action.payload
    }
  },
});

export const { changeThemeToLight, changeThemeToDark, changeThemeToBrown } = themeSlice.actions;

export default themeSlice.reducer;
