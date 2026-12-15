import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, incrementByAmount } from '../slice/counterSlice';
import { changeThemeToDark, changeThemeToLight } from '../slice/themeSlice';

const About = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  const theme = useSelector((state) => state.theme.value);

  return (
    <div className="flex flex-1 flex-col justify-center items-center text-white gap-6">
      <h1>Welcome to the About Page</h1>

      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(decrement())}
          className="px-3 py-1 border rounded"
        >
          -
        </button>
        <span>{count}</span>
        <button
          onClick={() => dispatch(increment())}
          className="px-3 py-1 border rounded"
        >
          +
        </button>
        <button
          onClick={() => dispatch(incrementByAmount(5))}
          className="px-3 py-1 border rounded"
        >
          +5
        </button>
      </div>

      <div className="flex items-center gap-4">
        <span>Theme: {theme}</span>
        <button
          onClick={() => dispatch(changeThemeToLight())}
          className="px-3 py-1 border rounded"
        >
          Light
        </button>
        <button
          onClick={() => dispatch(changeThemeToDark())}
          className="px-3 py-1 border rounded"
        >
          Dark
        </button>{' '}
        <button
          onClick={() => dispatch(changeTheme('pinky'))}
          className="px-3 py-1 border rounded"
        >
          Pinky
        </button>
      </div>
    </div>
  );
};

export default About;
