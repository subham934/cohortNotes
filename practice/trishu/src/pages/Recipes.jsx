import React, { useContext } from 'react';
import { RecipeDataContext } from '../context/RecipeContext';
import RecipeCard from '../components/RecipeCard';

const Recipes = () => {
  const { data } = useContext(RecipeDataContext);
  return (
    <div className="w-7xl mx-auto ">
      {data.length > 0 ? (
        <div className="flex flex-wrap">
          {data.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p className="text-center text-rose-500 text-5xl font-medium">No recipes available</p>
      )}
    </div>
  );
};

export default Recipes;
