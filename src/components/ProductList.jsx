import React from 'react';
import ProductItem from './ProductItem';

function ProductList({ products, onDelete }) {
  return (
    <ul>
      {products.map((product) => (
        <ProductItem key={product.code} product={product} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default ProductList;
