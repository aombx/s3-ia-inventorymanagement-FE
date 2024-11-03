import React from 'react';

function ProductItem({ product, onDelete }) {
  return (
    <li>
      <strong>{product.name}</strong> - {product.price} USD 
      {product.units > 0 ? ` - ${product.units} units` : ''} {/* Conditionally display units */}
      <button onClick={() => onDelete(product.code)}>Delete</button>
    </li>
  );
}

export default ProductItem;
