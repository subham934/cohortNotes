import { useState } from 'react';
import { Link } from 'react-router';
import { RecipeCard } from './RecipeCard';

const Fav = () => {
  const [favorite] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fav')) || [];
    } catch {
      return [];
    }
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-800 pb-5">
        <div>
          <p className="text-xs font-semibold tracking-wider text-red-400 uppercase">
            Saved
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
            Favorite Recipes
          </h1>
        </div>

        <span className="rounded-full border border-gray-700 bg-gray-950/70 px-4 py-1.5 text-xs font-semibold text-gray-300">
          {favorite.length} {favorite.length === 1 ? 'Favorite' : 'Favorites'}
        </span>
      </div>

      {favorite.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorite.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-gray-700 bg-gray-950/50 py-16 text-center">
          <p className="text-lg font-semibold text-gray-300">
            No Favorite Recipes Found
          </p>
          <p className="text-sm text-gray-500">
            Open any recipe and tap the heart icon to save it here.
          </p>
          <Link
            to="/recipes"
            className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
          >
            Browse Recipes
          </Link>
        </div>
      )}
    </div>
  );
};

export default Fav;
