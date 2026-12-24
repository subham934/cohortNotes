import { useState } from 'react';
import Card from '../components/Card';

const Favorite = () => {
  const [favorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorites')) || [];
    } catch {
      return [];
    }
  });

  return (
    <main className="min-h-screen bg-[#07090e] px-4 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold">
          My Favorites
        </h1>

        {favorites.length === 0 && (
          <p className="text-slate-400">
            No favorite games added yet.
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((game) => (
            <Card key={game.id} game={game} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Favorite;