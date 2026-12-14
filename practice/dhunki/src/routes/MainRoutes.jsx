import React from 'react'
import {Routes, Route} from 'react-router' 
import Home from '../pages/Home'
import Products from '../pages/Products'
import Contact from '../pages/Contact'
import Courses from '../pages/Courses'
import About from '../pages/About'
const MainRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path="/" element={<Home/>}  />
            <Route path="/about" element={<About/>}  />
            <Route path="/products" element={<Products/>}  />
            <Route path="/contact" element={<Contact/>}  />
            <Route path="/courses" element={<Courses/>}  />
        </Routes>
    </div>
  )
}

export default MainRoutes