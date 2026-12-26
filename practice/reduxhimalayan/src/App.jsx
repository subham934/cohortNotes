import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount,
} from './store/slice/couterSlice';

const App = () => {
  const count = useSelector((state) => state.count.value);
  const dispatch = useDispatch();
  console.log("count", count);
  return (
    <div className="w-full h-screen bg-gray-900 text-white">
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <h1 className="text-4xl font-bold">Counter - {count}</h1>
        <div className="flex gap-4">
          <button
            onClick={() => dispatch(increment())}
            className="px-4 py-2 bg-blue-600 rounded"
          >
            Increment
          </button>
          <button
            onClick={() => dispatch(decrement())}
            className="px-4 py-2 bg-red-600 rounded"
          >
            Decrement
          </button>
          <button
            onClick={() => dispatch(incrementByAmount(12))}
            className="px-4 py-2 bg-fuchsia-600 rounded"
          >
            Increment By Amount
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
