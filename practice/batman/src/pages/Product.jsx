import React from 'react';
import { Outlet } from 'react-router';
const Product = () => {
  return (
    <div>
      <h1>Product</h1>
      <Outlet />
    </div>
  );
};

export default Product;
