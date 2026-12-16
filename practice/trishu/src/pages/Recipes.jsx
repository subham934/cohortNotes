import React, { useContext } from 'react';
import { RecipeDataContext } from '../context/RecipeContext';
import RecipeCard from '../components/RecipeCard';

const Recipes = () => {
  const { data } = useContext(RecipeDataContext);
  return (
    <div className="    max-w-7xl mx-auto px-4">
      {data.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 mt-7 mb-3 items-stretch">
          {data.map((recipe) => (
            <RecipeCard key={recipe.title} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p className="text-center text-rose-500 text-5xl font-medium">No recipes available</p>
      )}
    </div>
  );
};

export default Recipes;
