import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, incrementBy5 } from './slices/counterSlice';
import {
  changeThemeToBrown,
  changeThemeToDark,
  changeThemeToLight,
} from './slices/themeSlice';

const App = () => {
  const num = useSelector((state) => state.counter.value);
  const theme = useSelector((state) => state.theme.value);

  const dispatch = useDispatch();

  const handleLightTheme = () => {
    dispatch(changeThemeToLight());
  };

  const handleDarkTheme = () => {
    dispatch(changeThemeToDark());
  };

  const handleBrownTheme = () => {
    dispatch(changeThemeToBrown('brown'));
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '20px',
        backgroundColor:
          theme === 'light' ? 'white' : theme === 'dark' ? '#1e1e1e' : 'brown',
        color: theme === 'light' ? 'black' : 'white',
      }}
    >
      <h1>{num}</h1>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          dispatch(decrement());
        }}
      >
        Decrement
      </button>
      <button
        onClick={() => {
          dispatch(incrementBy5(5));
        }}
      >
        Increment By 5
      </button>

      <h1>Theme: {theme}</h1>
      <button onClick={handleLightTheme}>Light</button>
      <button onClick={handleDarkTheme}>Dark</button>
      <button onClick={handleBrownTheme}>Brown</button>
    </div>
  );
};

export default App;
