import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  // 🐛 DEBUGGING: Ye line aapke browser console me batayegi ki exact kya data aa raha hai
  console.log("Data coming to ProductCard:", product);

  // 1. Safe Image Check
  const firstImage = product?.images?.[0];
  const imageUrl = firstImage 
    ? (firstImage.startsWith('http') ? firstImage : `https://bakery-api-jxwt.onrender.com/${firstImage}`) 
    : "https://via.placeholder.com/300?text=No+Image";

  // 2. Safe Price & Weight Check
  const displayPrice = product?.weights?.[0]?.price || "N/A";
  const displayWeight = product?.weights?.[0]?.weight || "N/A";

  return (
    <div className="product-card">
      <div className="card-image-wrapper">
        <img src={imageUrl} alt={product?.cakeName || "Cake"} />
      </div>
      <div className="card-content">
        <h3>{product?.cakeName || "Unnamed Cake"}</h3> 
        
        <p className="price">₹{displayPrice}</p>
        <p className="weight-tag">{displayWeight}</p>
        
        <Link to={`/cakes/${product?.cakeSlug || '#'}`} className="view-btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;