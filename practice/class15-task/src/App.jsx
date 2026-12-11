import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Route, Routes } from 'react-router';
import Home from './pages/Home';
import Product from './pages/Product';
import ProductDetails from './pages/ProductDetails';
const App = () => {
  
  return (

    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/product" element={<Product/>} />
      <Route path="/product/:productId" element={<ProductDetails/>} />
    </Routes>


  );
};

export default App;
