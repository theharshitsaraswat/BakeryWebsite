import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { slug } = useParams(); // URL se slug extract karna
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // User selections
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [customText, setCustomText] = useState("");
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(`https://bakery-api-jxwt.onrender.com/api/public/cakes/${slug}`);
        if (response.data.success) {
          const cakeData = response.data.data;
          setProduct(cakeData);

          // By default, sabse pehla weight select kar do (e.g., 500 gm)
          if (cakeData.weights && cakeData.weights.length > 0) {
            setSelectedWeight(cakeData.weights[0]);
          }
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product details:", error);
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [slug]);
  const handleNextImage = () => {
    if (product?.images) {
      setCurrentImgIndex((prev) => (prev + 1) % product.images.length);
    }
  };

  const handlePrevImage = () => {
    if (product?.images) {
      setCurrentImgIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
    }
  };

  // WhatsApp Order Generator
  const handleWhatsAppOrder = () => {
    const phoneNumber = "919529054300"; // Yahan Apna Real WhatsApp Number Daalein
    const productUrl = window.location.href; // Current page ka link

    let message = `Hello Kirti Bakers,\n\nI would like to order this cake:\n\n`;
    message += `🎂 *Cake:* ${product.cakeName}\n`;

    if (selectedWeight) {
      message += `⚖️ *Weight:* ${selectedWeight.weight}\n`;
      message += `💰 *Price:* ₹${selectedWeight.price}\n`;
    }

    if (product.flavour) message += `😋 *Flavour:* ${product.flavour}\n`;
    if (customText) message += `✍️ *Message on Cake:* ${customText}\n`;

    message += `\n🔗 *Link:* ${productUrl}\n\nThank You!`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  if (loading) {
    return <div className="loading-state">Loading delicious details...</div>;
  }

  if (!product) {
    return <div className="error-state">Sorry, this cake is currently unavailable.</div>;
  }

  // Safe Image Checking (Same logic as ProductCard)
  const currentImage = product.images?.[currentImgIndex];
  const imageUrl = currentImage 
    ? (currentImage.startsWith('http') ? currentImage : `https://bakery-api-jxwt.onrender.com/${currentImage}`) 
    : "https://via.placeholder.com/600?text=No+Image";
    

  return (
    <motion.div
      className="product-details-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Left: Big Product Image */}
      {/* Left: Interactive Image Slider */}
      <div className="details-image-section">
        <div className="image-slider-wrapper">
          
          {/* Left Arrow (Only show if more than 1 image) */}
          {product.images?.length > 1 && (
            <button className="slider-arrow left" onClick={handlePrevImage}>
              <i className="fa-solid fa-chevron-left"></i>
            </button>
          )}

          <img src={imageUrl} alt={product.cakeName} className="main-cake-image" />

          {/* Right Arrow */}
          {product.images?.length > 1 && (
            <button className="slider-arrow right" onClick={handleNextImage}>
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          )}
          {/* Image Dots Indicator */}
          {product.images?.length > 1 && (
            <div className="slider-dots">
              {product.images.map((_, idx) => (
                <span 
                  key={idx} 
                  className={`dot ${idx === currentImgIndex ? 'active' : ''}`}
                  onClick={() => setCurrentImgIndex(idx)}
                ></span>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* Right: Product Information */}
      <div className="details-info-section">
        <span className="category-badge">{product.category?.categoryName || "Premium Cake"}</span>
        <h1 className="cake-title">{product.cakeName}</h1>

        {/* Dynamic Price based on selected weight */}
        <h2 className="cake-price">₹{selectedWeight ? selectedWeight.price : "N/A"}</h2>

        <p className="cake-description">{product.description}</p>

        {product.flavour && (
          <p className="cake-flavour"><strong>Flavour:</strong> {product.flavour}</p>
        )}

        {/* Dynamic Weight Selector */}
        {product.weights && product.weights.length > 0 && (
          <div className="weight-selection">
            <h3>Select Weight:</h3>
            <div className="weight-buttons">
              {product.weights.map((w, index) => (
                <button
                  key={index}
                  className={`weight-btn ${selectedWeight?.weight === w.weight ? "active" : ""}`}
                  onClick={() => setSelectedWeight(w)}
                >
                  {w.weight}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Custom Text Input for Cake */}
        <div className="custom-message-input">
          <label>Message on Cake (Optional):</label>
          <input
            type="text"
            placeholder="e.g., Happy Birthday Harshit"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
          />
        </div>

        {/* Magic WhatsApp Button */}
        <button className="whatsapp-order-btn" onClick={handleWhatsAppOrder}>
          <i className="fa-brands fa-whatsapp"></i> Order on WhatsApp
        </button>
      </div>
    </motion.div>
  );
};

export default ProductDetails;