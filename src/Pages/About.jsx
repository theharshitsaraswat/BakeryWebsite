import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "./About.css";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const About = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Backend API URL
  const API_URL = "https://bakery-api-jxwt.onrender.com/api/about";
  const IMAGE_BASE_URL = "https://bakery-api-jxwt.onrender.com/uploads/";

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const res = await axios.get(API_URL);
        if (res.data.success) {
          setAboutData(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching about data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutData();
  }, []);

  if (loading) {
    return <div style={{ textAlign: "center", padding: "100px 20px" }}>Loading our story...</div>;
  }

  // Safe fallback agar data fetch na ho
  const data = aboutData || {};

  
  const getOwnerImage = (imageName) => {
    
    if (!imageName || imageName === "Kirti Jain.jpg") {
      return "/Kirti Jain.jpg";
    }
    
   
    if (imageName.startsWith("uploads/") || imageName.startsWith("uploads\\")) {
          return `https://bakery-api-jxwt.onrender.com/${imageName}`;
    }

    
    return `https://bakery-api-jxwt.onrender.com/uploads/about/${imageName}`;
  };

  
  const getWhatsAppLink = (number) => {
    if (!number) return "#";
    if (number.includes("wa.me")) return number;
    return `https://wa.me/${number.replace(/[^0-9]/g, "")}`;
  };

  return (
    <div className="about-page">
      {/* Hero Header */}
      <motion.section
        className="about-hero"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          About The Kirti Bakers
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Baking memories, one slice at a time.
        </motion.p>
      </motion.section>

      {/* Bakery Story Section */}
      <motion.section
        className="about-section story-container"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <motion.div
          className="story-content"
          whileHover={{
            scale: 1.02,
            y: -6,
          }}
          transition={{
            type: "spring",
            stiffness: 180,
          }}
        >
          <h2>Our Baking Journey</h2>

          {/* DYNAMIC PARAGRAPH 1 */}
          <p>{data.journeyParagraph1}</p>

          {/* DYNAMIC PARAGRAPH 2 */}
          <p>{data.journeyParagraph2}</p>
        </motion.div>
      </motion.section>

      {/* Owner Section */}
      <section className="about-section owner-section">
        <motion.h2
          className="section-title"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          Meet the Founder
        </motion.h2>

        <motion.div
          className="owner-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div
            className="owner-image-wrapper"
            whileHover={{
              scale: 1.03,
            }}
            transition={{ duration: 0.3 }}
          >
            {/* DYNAMIC OWNER IMAGE */}
            <motion.img
              src={getOwnerImage(data.ownerImage)}
              alt="Owner - Kirti Bakers"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          <div className="owner-info">
            {/* FIXED NAME & TITLE */}
            <h3>Kirti Jain</h3>
            <span className="owner-title">Head Baker & Founder</span>

            {/* DYNAMIC OWNER BIO */}
            <p>{data.ownerBio}</p>

            {/* DYNAMIC SOCIAL LINKS */}
            <div className="owner-socials">
              <a
                href={data.instagramUrl || "#"}
                target="_blank"
                rel="noreferrer"
                className="social-btn insta"
              >
                <i className="fa-brands fa-instagram"></i>
                Instagram
              </a>

              <a
                href={getWhatsAppLink(data.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="social-btn wa"
              >
                <i className="fa-brands fa-whatsapp"></i>
                WhatsApp
              </a>

              <a
                href={`tel:${data.phoneNumber ? data.phoneNumber.replace(/[^0-9+]/g, "") : ""}`}
                className="social-btn call"
              >
                <i className="fa-solid fa-phone"></i>
                Call Us
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us Features (STATIC - AS REQUESTED) */}
      <motion.section
        className="about-section features-grid"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <motion.div
          className="feature-item"
          variants={fadeUp}
          whileHover={{
            y: -10,
            scale: 1.04,
          }}
          transition={{
            type: "spring",
            stiffness: 220,
          }}
        >
          <motion.i
            className="fa-solid fa-wheat-awn"
            whileHover={{
              rotate: 15,
              scale: 1.2,
            }}
          />
          <h4>100% Fresh Ingredients</h4>
          <p>We source pure butter, premium cocoa, and fresh fruits for all our bakes.</p>
        </motion.div>

        <motion.div
          className="feature-item"
          variants={fadeUp}
          whileHover={{
            y: -10,
            scale: 1.04,
          }}
          transition={{
            type: "spring",
            stiffness: 220,
          }}
        >
          <motion.i
            className="fa-solid fa-cake-candles"
            whileHover={{
              rotate: -15,
              scale: 1.2,
            }}
          />
          <h4>Custom Designs</h4>
          <p>Got a specific design in mind? We customize cakes to match your dream vision.</p>
        </motion.div>

        <motion.div
          className="feature-item"
          variants={fadeUp}
          whileHover={{
            y: -10,
            scale: 1.04,
          }}
          transition={{
            type: "spring",
            stiffness: 220,
          }}
        >
          <motion.i
            className="fa-solid fa-truck-fast"
            whileHover={{
              x: 8,
              scale: 1.2,
            }}
          />
          <h4>Safe & On-Time Delivery</h4>
          <p>Carefully packed and delivered fresh right when you need it.</p>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default About;