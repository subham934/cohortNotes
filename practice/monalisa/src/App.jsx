import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { decrement, increment, incrementbyAmount } from './slice/counterSlice';
import {
  changeThemeToLight,
  changeThemeToDark,
  changeTheme,
} from './slice/themeSlice';
const App = () => {
  const num = useSelector((state) => state.counter.value);
  const theme = useSelector((state) => state.theme.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Number {num}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementbyAmount(5))}>
        Increment By 5
      </button>
      <br />
      <br />
      <br />
      <hr />

      <h2>Theme: {theme}</h2>
      <button
        onClick={() => {
          dispatch(changeThemeToLight());
        }}
      >
        changeToLight
      </button>
      <button
        onClick={() => {
          dispatch(changeThemeToDark());
        }}
      >
        changeToDark
      </button>
      <button
        onClick={() => {
          dispatch(changeTheme('brown'));
        }}
      >
        changetoBrown
      </button>
      <button
        onClick={() => {
          dispatch(changeTheme('pink'));
        }}
      >
        changeToPink
      </button>
      <button
        onClick={() => {
          dispatch(changeTheme('blue'));
        }}
      >
        changeToBlue
      </button>
      <button
        onClick={() => {
          dispatch(changeTheme('green'));
        }}
      >
        changeToGreen
      </button>
    </div>
  );
};

export default App;
