import React, { useEffect, useState } from 'react';
import axios from 'axios';

const App = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const getData = async () => {
    setLoading(true);

    const response = await axios.get('https://picsum.photos/v2/list', {
      params: {
        page: page,
        limit: 12,
      },
    });

    const images = response.data.map((item) => {
      return new Promise((resolve) => {
        const img = new Image();

        img.onload = () => resolve();
        img.onerror = () => resolve();

        img.src = item.download_url;
      });
    });

    await Promise.all(images);

    setData(response.data);
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, [page]);

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-gray-700 flex items-center justify-center">
        <h1 className="text-white text-2xl">Loading images...</h1>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-700 p-4">
      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {data.map((item) => (
          <div
            key={item.id}
            className="group bg-[#1E1B18] border border-white/10 rounded-2xl overflow-hidden shadow-sm hover:border-yellow-600/60 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="overflow-hidden h-52">
              <img
                src={item.download_url}
                alt={item.author}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="px-4 py-3.5 flex items-center justify-between">
              <h3 className="text-sm font-serif font-medium tracking-wide text-[#F5EFE6] truncate">
                {item.author}
              </h3>
              <span className="h-px w-6 bg-yellow-600/70 shrink-0 ml-3" />
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-6 text-white">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="bg-blue-600 px-4 py-2 rounded-lg cursor-pointer disabled:opacity-50"
        >
          Previous
        </button>

        <span>Page {page}</span>

        <button
          onClick={() => setPage(page + 1)}
          className="bg-blue-600 px-4 py-2 rounded-lg cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;