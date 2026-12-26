import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount,
  reset,
} from './store/slice/couterSlice';
import Thunk from './components/Thunk';

const App = () => {
  const count = useSelector((state) => state.count.value);
  const dispatch = useDispatch();

  const [amount, setAmount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-700 text-white">
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
        <h1 className="text-4xl font-bold">
          Counter - {count}
        </h1>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => dispatch(increment())}
            className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
          >
            Increment
          </button>

          <button
            onClick={() => dispatch(decrement())}
            className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700"
          >
            Decrement
          </button>

          <button
            onClick={() => dispatch(reset())}
            className="rounded-lg bg-gray-600 px-4 py-2 hover:bg-gray-700"
          >
            Reset
          </button>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-28 rounded-lg border border-gray-600 bg-gray-800 px-4 py-2 text-white outline-none focus:border-fuchsia-500"
          />

          <button
            onClick={() => dispatch(incrementByAmount(amount))}
            className="rounded-lg bg-fuchsia-600 px-4 py-2 hover:bg-fuchsia-700"
          >
            Increment By Amount
          </button>
        </div>
      </div>
      <Thunk/>
    </div>
  );
};

export default App;