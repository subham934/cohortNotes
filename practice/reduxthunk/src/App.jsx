import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchData } from './slice/userSlice';

const App = () => {
  const dispatch = useDispatch();
  const { loading, data = [], error } = useSelector((state) => state.user);

  return (
    <div className="bg-zinc-900 min-h-screen w-full text-white p-6">
      <div className="flex justify-center mb-6">
        <button
          onClick={() => dispatch(fetchData())}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold px-6 py-2 rounded-lg transition-colors cursor-pointer"
        >
          {loading ? 'Fetching...' : 'Fetch Data'}
        </button>
      </div>

      {loading && <p className="text-center text-zinc-400">Loading...</p>}
      {error && <p className="text-center text-red-400">{String(error)}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-16">
        {Array.isArray(data) &&
          data.map((product) => (
            <div
              key={product.id}
              className="bg-zinc-800 rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain rounded-md p-2 mb-4"
              />
              <h2 className="text-lg font-semibold line-clamp-2 mb-2">
                {product.title}
              </h2>
              <p className="text-emerald-400 font-bold mt-auto">
                ${product.price}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default App;