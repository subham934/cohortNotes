import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchData } from '../store/slice/userSlice';

const Thunk = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.user);

  return (
    <div className="p-6 text-white">
      <button
        onClick={() => dispatch(fetchData())}
        disabled={loading}
        className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Loading...' : 'Fetch Data'}
      </button>

      {error && <p className="mt-4 text-red-400">{error}</p>}

      <ul className="mt-6 space-y-2">
        {data.map((product) => (
          <li key={product.id} className="rounded-lg bg-gray-800 p-4">
            {product.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Thunk;