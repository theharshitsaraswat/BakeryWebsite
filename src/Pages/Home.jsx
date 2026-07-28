import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../Component/ProductCard";
import "./Home.css";

const heroImages = [
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200",
  "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=1200",
  "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=1200",
  "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200",
];

const dummyProducts = [
  {
    _id: "1",
    name: "Chocolate Truffle",
    price: 799,
    weight: "1 KG",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
  },
  {
    _id: "2",
    name: "Red Velvet Delight",
    price: 899,
    weight: "1 KG",
    image:
      "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=500",
  },
  {
    _id: "3",
    name: "Classic Pineapple",
    price: 599,
    weight: "1 KG",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c13136?w=500",
  },
  {
    _id: "4",
    name: "Butterscotch Crunch",
    price: 699,
    weight: "1 KG",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="home-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      {/* HERO */}

      <section className="hero-section">
        {heroImages.map((img, index) => (
          <motion.div
            key={index}
            className={`hero-slide ${
              index === currentSlide ? "active" : ""
            }`}
            style={{
              backgroundImage: `linear-gradient(rgba(74,46,27,.45),rgba(74,46,27,.45)),url(${img})`,
            }}
            animate={{
              scale: index === currentSlide ? 1.05 : 1,
            }}
            transition={{
              duration: 4,
              ease: "linear",
            }}
          />
        ))}

        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.h1
            variants={item}
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              y: {
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut",
              },
            }}
          >
            Baked Fresh, Delivered with Love
          </motion.h1>

          <motion.p variants={item}>
            Explore our handcrafted premium cakes made for your special
            celebrations.
          </motion.p>

          <motion.div variants={item}>
            <motion.div
              whileHover={{
                scale: 1.08,
                y: -4,
                boxShadow: "0px 12px 30px rgba(0,0,0,.25)",
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              <Link className="hero-btn" to="/cakes">
                Explore All Cakes
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* PRODUCTS */}

      <motion.section
        className="section-container"
        initial={{
          opacity: 0,
          y: 70,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 0.8,
        }}
      >
        <motion.h2
          className="section-title"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
        >
          Our Best Cake Designs
        </motion.h2>

        <motion.div
          className="products-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
          }}
        >
          {dummyProducts.map((product) => (
            <motion.div
              key={product._id}
              variants={item}
              
              transition={{
                type: "spring",
                stiffness: 220,
              }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </motion.div>
  );
};

export default Home;