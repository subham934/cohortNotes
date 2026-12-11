import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react';

export const ProductDataContext = createContext();

const ProductContext = (props) => {
  const [productData, setProductData] = useState([]);

  const getData = async () => {
    try {
      const response = await axios.get('https://fakestoreapi.com/products/');
      //   console.log(response.data);
      setProductData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <ProductDataContext.Provider value={[productData, setProductData]}>
        {props.children}
      </ProductDataContext.Provider>
    </div>
  );
};

export default ProductContext;
