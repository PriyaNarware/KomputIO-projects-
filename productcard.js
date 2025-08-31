import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: 10, width: 200 }}>
      <img src={product.imageURL} alt={product.title} style={{ width: '100%' }} />
      <h4>{product.title}</h4>
      <p>₹{product.price}</p>
    </div>
  );
};

export default ProductCard;
