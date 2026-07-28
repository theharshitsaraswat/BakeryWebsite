import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "../Component/ProductCard";
import "./Cakes.css";

const dummyAllProducts = [
  {
    _id: "1",
    name: "Chocolate Truffle",
    price: 799,
    weight: "1 KG",
    category: "Birthday",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
  },
  {
    _id: "2",
    name: "Red Velvet Delight",
    price: 899,
    weight: "1 KG",
    category: "Anniversary",
    image:
      "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=500",
  },
  {
    _id: "3",
    name: "Royal Tier Wedding Cake",
    price: 2499,
    weight: "3 KG",
    category: "Wedding",
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=500",
  },
  {
    _id: "4",
    name: "Classic Pineapple",
    price: 599,
    weight: "1 KG",
    category: "Birthday",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c13136?w=500",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const Cakes = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Birthday", "Wedding", "Anniversary"];

  const filteredProducts =
    selectedCategory === "All"
      ? dummyAllProducts
      : dummyAllProducts.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <div className="cakes-page-container">

      <motion.h1
        className="page-title"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Our Cake Collection
      </motion.h1>

      <motion.div
        className="category-tabs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {categories.map((cat) => (
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            key={cat}
            className={`tab-btn ${
              selectedCategory === cat ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          className="products-grid"
          variants={containerVariants}
          initial="hidden"
          animate="show"
          exit={{ opacity: 0 }}
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product._id}
              variants={itemVariants}
              
              viewport={{ once: true }}
              initial="hidden"
              whileInView="show"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Cakes;