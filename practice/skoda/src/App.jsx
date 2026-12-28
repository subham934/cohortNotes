import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  increment,
  decrement,
  reset,
  incrementByAmount,
} from './slice/couterSlice';
import { fetchData } from './slice/userSlice';

const App = () => {
  const count = useSelector((state) => state.counter.value);
  const user = useSelector((state) => state.user.data);
  
  const dispatch = useDispatch();


  const getProductData = () =>{
    dispatch(fetchData());
  }

  return (
    <div className="bg-zinc-800 text-white w-full min-h-screen">
      <h1 className="text-4xl font-bold text-center pt-10">Counter: {count}</h1>
      <div className="flex justify-center items-center gap-4 mt-10">
        <button
          onClick={() => dispatch(increment())}
          className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
        >
          Increment
        </button>
        <button
          onClick={() => dispatch(decrement())}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
        >
          Decrement
        </button>
        <button
          onClick={() => dispatch(reset())}
          className="bg-gray-500 hover:bg-gray-600 px-4 py-2 rounded"
        >
          Reset
        </button>
        <button
          onClick={() => dispatch(incrementByAmount(12))}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
        >
          Increment by 12
        </button>
      </div>

      <div>
        <button
          onClick={getProductData}
          className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded"
        >
          Fetch Data
        </button>
        {user.map((product) => (
          <div key={product.id}>
            <h2>{product.title}</h2>
            <p>{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
