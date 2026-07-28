import React from "react";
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

          <p>
            Welcome to <strong>The Kirti Bakers</strong> Founded with a deep
            passion for sweet celebrations, we pride ourselves on baking fresh,
            delicious, and beautifully crafted cakes every single day.
          </p>

          <p>
            From rich chocolate truffle cakes to elegant multi-tiered wedding
            cakes, we use only premium quality ingredients to ensure every bite
            is pure bliss. Whether it's a birthday, anniversary, or a simple
            craving, we are here to make your sweet moments even more special!
          </p>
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
            <motion.img
              src="Kirti Jain.jpg"
              alt="Owner - Kirti Bakers"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* No animation here */}
          <div className="owner-info">
            <h3>Kirti Jain</h3>

            <span className="owner-title">
              Head Baker & Founder
            </span>

            <p>
              "Baking is an art where recipes are transformed into happiness.
              At Kirti Bakers, my mission is simple—to deliver uncompromising
              fresh taste and joyful designs to every doorstep."
            </p>

            <div className="owner-socials">
              <a
                href="https://www.instagram.com/shree_arihant_bakers"
                target="_blank"
                rel="noreferrer"
                className="social-btn insta"
              >
                <i className="fa-brands fa-instagram"></i>
                Instagram
              </a>

              <a
                href="https://wa.me/+919529054300"
                target="_blank"
                rel="noreferrer"
                className="social-btn wa"
              >
                <i className="fa-brands fa-whatsapp"></i>
                WhatsApp
              </a>

              <a
                href="tel:+919529054300"
                className="social-btn call"
              >
                <i className="fa-solid fa-phone"></i>
                Call Us
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us Features */}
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

          <p>
            We source pure butter, premium cocoa, and fresh fruits for all our
            bakes.
          </p>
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

          <p>
            Got a specific design in mind? We customize cakes to match your
            dream vision.
          </p>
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

          <p>
            Carefully packed and delivered fresh right when you need it.
          </p>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default About;