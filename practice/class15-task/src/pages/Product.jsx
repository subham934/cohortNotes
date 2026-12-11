import React, { useContext } from 'react';
import { ProductDataContext } from '../context/ProductContext';
import { Link } from 'react-router';

const Product = () => {
  const [productData] = useContext(ProductDataContext);
  return (
    <div>
      <div className="allProducts">
        {productData.map((product) => (
          <Link
            className="product"
            key={product.id}
            to={`/product/${product.id}`}
          >
            <img src={product.image} alt={product.title} />
            <h2>{product.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Product;
