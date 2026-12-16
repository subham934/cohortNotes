import React, { useState } from 'react';
import axios from '../utils/axios';

const Home = () => {
  const [products, setProducts] = useState([]);

  const getProduct = async () => {
    try {
      const response = await axios.get('/products');
      setProducts(response.data.products);
      console.log('Fetched products:', response.data.products);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-10 text-zinc-100">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Store Catalog</h1>
          <button
            onClick={getProduct}
            className="cursor-pointer rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-600 active:scale-95"
          >
            Get Products
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-16 gap-y-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group flex w-72 flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/80 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:shadow-xl"
            >
              <div className="aspect-square w-full overflow-hidden bg-white p-6">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-rose-400">
                    {product.category}
                  </span>
                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-zinc-100">
                    {product.title}
                  </h3>
                </div>

                <p className="mt-3 text-base font-bold text-zinc-100">
                  ${product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;