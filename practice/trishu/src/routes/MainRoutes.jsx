import React from 'react';
import { Routes, Route } from 'react-router';
import Home from '../pages/Home';
import About from '../pages/About';
import Recipes from '../pages/Recipes';
import Create from '../pages/Create';
import SingleRecipe from '../pages/SingleRecipe';

const MainRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/details/:id" element={<SingleRecipe />} />
        <Route path="/create-recipe" element={<Create />} />
      </Routes>
    </div>
  );
};

export default MainRoutes;
