import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="card-image-wrapper">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="card-content">
        <h3>{product.name}</h3>
        <p className="price">₹{product.price}</p>
        <p className="weight-tag">{product.weight}</p>
        <Link to={`/product/${product._id}`} className="view-btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;