import React from 'react'
import {Route, Routes} from "react-router"
import Home from '../pages/Home'
import Recipes from '../pages/Recipes'
import About from '../pages/About'
import Create from '../pages/Create'
import SingleRecipe from '../pages/SingleRecipe'
import PageNotFound from '../pages/PageNotFound'
import Fav from '../pages/Fav'
const MainRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/about" element={<About/>} />
            <Route path="/recipes" element={<Recipes/>} />
            <Route path="/recipes/details/:id" element={<SingleRecipe/>} />
            <Route path="/create-recipes" element={<Create/>} />
            <Route path="/fav" element={<Fav/>} />
            <Route path="*" element={<PageNotFound/>} />
        </Routes>
    </div>
  )
}

export default MainRoutes