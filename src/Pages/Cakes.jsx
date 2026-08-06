import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import ProductCard from "../Component/ProductCard";
import "./Cakes.css";

// Animation variants for Staggered Grid
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  },
};

const Cakes = () => {
  const [cakes, setCakes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Axios se parallel API calls (Categories + Cakes)
    const fetchData = async () => {
      try {
        const [categoriesRes, cakesRes] = await Promise.all([
          axios.get("https://bakery-api-jxwt.onrender.com/api/public/categories"),
          axios.get("https://bakery-api-jxwt.onrender.com/api/public/cakes"),
        ]);

        if (categoriesRes.data.success) {
          setCategories(categoriesRes.data.data);
        }
        if (cakesRes.data.success) {
          setCakes(cakesRes.data.data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filtering logic: API me category object populate ho raha hai, isliye cake.category?.categoryName check kar rahe hain
  const filteredCakes = selectedCategory === "All"
    ? cakes
    : cakes.filter((cake) => cake.category?.categoryName === selectedCategory);

  return (
    <motion.div
      className="cakes-page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <motion.h1
        className="page-title"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Our Cake Collection
      </motion.h1>

      {/* Dynamic Category Tabs */}
      <motion.div
        className="category-tabs"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <button
          className={`tab-btn ${selectedCategory === "All" ? "active" : ""}`}
          onClick={() => setSelectedCategory("All")}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat._id}
            className={`tab-btn ${selectedCategory === cat.categoryName ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat.categoryName)}
          >
            {cat.categoryName}
          </button>
        ))}
      </motion.div>

      {/* Product Grid */}
      {loading ? (
        <div style={{ textAlign: "center", marginTop: "50px", color: "#666" }}>
          Loading fresh cakes...
        </div>
      ) : (
        <motion.div
          className="products-grid"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {filteredCakes.length > 0 ? (
            filteredCakes.map((product) => (
              <motion.div key={product._id} variants={item}>
               {/* // Products Grid section ke andar: */}
                <ProductCard product={product} />

              </motion.div>
            ))
          ) : (
            <p style={{ textAlign: "center", width: "100%", gridColumn: "1/-1", color: "#666" }}>
              No cakes found for this category.
            </p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

export default Cakes;