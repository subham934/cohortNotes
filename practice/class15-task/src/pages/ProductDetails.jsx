import React, { useContext } from 'react';
import { ProductDataContext } from '../context/ProductContext';
import { useParams } from 'react-router';

const ProductDetails = () => {
  const [productData] = useContext(ProductDataContext);
  const { productId } = useParams();

  const selectedData = productData.find((elem) => elem.id == productId);

  return (
    <div>
      <div>
        <img src={selectedData.image} alt={selectedData.title} />
        <h2>{selectedData.title}</h2>
        <h5>${selectedData.price}</h5>
      </div>
    </div>
  );
};

export default ProductDetails;
