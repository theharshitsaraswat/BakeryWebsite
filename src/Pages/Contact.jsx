import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import "./Contact.css";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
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
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const floating = {
  animate: {
    y: [0, -8, 0],
    transition: {
      repeat: Infinity,
      duration: 4,
      ease: "easeInOut",
    },
  },
};

const Contact = () => {
  // API State
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  // Fetch Contact Data from API
  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const res = await axios.get("https://bakery-api-jxwt.onrender.com/api/contact/public");
        if (res.data.success) {
          setContactData(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching contact data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContactInfo();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Safe Fallback Data (Taki API fail hone par layout break na ho)
  const data = contactData || {
    whatsappNumber: "+919529054300",
    whatsappDescription: "Hello Kirti Bakers!",
    phoneNumber: "+919529054300",
    instagramUrl: "https://www.instagram.com/shree_arihant_bakers",
    instagramUsername: "@shree_arihant_bakers",
    workingDays: "Mon - Sun",
    openingTime: "09:00",
    closingTime: "22:00",
  };

  // Time Formatter (e.g. 09:00 -> 9:00 AM)
  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const [hours, minutes] = timeStr.split(':');
    let h = parseInt(hours, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h}:${minutes} ${ampm}`;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const text = `Hello Kirti Bakers,\n\nName: ${formData.name}\n\nPhone: ${formData.phone}\n\nMessage: ${formData.message}`;
    
    // Automatically use the dynamic WhatsApp number
    const waNum = data.whatsappNumber.replace(/[^0-9]/g, "");

    window.open(
      `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  if (loading) {
    return <div style={{ textAlign: "center", padding: "100px 20px" }}>Loading Contact Details...</div>;
  }

  return (
    <motion.div
      className="contact-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: .7 }}
    >
      {/* HERO */}

      <section className="contact-hero">

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.h1
            variants={item}
            {...floating}
          >
            Get in Touch
          </motion.h1>

          <motion.p variants={item}>
            We'd love to hear from you! Reach out for custom
            orders or any queries.
          </motion.p>

        </motion.div>

      </section>

      <div className="contact-container">

        {/* CONTACT CARDS */}

        <motion.section
          className="contact-cards-grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >

          <motion.a
            variants={item}
            whileHover={{
              y: -12,
              scale: 1.04,
              rotate: -1,
              boxShadow: "0 20px 40px rgba(0,0,0,.15)",
            }}
            whileTap={{ scale: .95 }}
            href={`https://wa.me/${data.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(data.whatsappDescription)}`}
            target="_blank"
            rel="noreferrer"
            className="contact-card wa-card"
          >
            <motion.div
              className="card-icon"
              whileHover={{
                rotate: 360,
                scale: 1.15,
              }}
              transition={{
                duration: .8,
              }}
            >
              <i className="fa-brands fa-whatsapp"></i>
            </motion.div>

            <h3>WhatsApp Us</h3>

            <p>Instant chat for quick orders</p>

            <span className="card-action">
              Chat Now →
            </span>

          </motion.a>

          <motion.a
            variants={item}
            whileHover={{
              y: -12,
              scale: 1.04,
              rotate: 1,
              boxShadow: "0 20px 40px rgba(0,0,0,.15)",
            }}
            whileTap={{ scale: .95 }}
            href={`tel:${data.phoneNumber.replace(/[^0-9+]/g, "")}`}
            className="contact-card call-card"
          >

            <motion.div
              className="card-icon"
              whileHover={{
                rotate: 25,
                scale: 1.15,
              }}
            >
              <i className="fa-solid fa-phone"></i>
            </motion.div>

            <h3>Call Us Direct</h3>

            <p>{data.phoneNumber}</p>

            <span className="card-action">
              Call Now →
            </span>

          </motion.a>

          <motion.a
            variants={item}
            whileHover={{
              y: -12,
              scale: 1.04,
              rotate: -1,
              boxShadow: "0 20px 40px rgba(0,0,0,.15)",
            }}
            whileTap={{ scale: .95 }}
            href={data.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="contact-card insta-card"
          >

            <motion.div
              className="card-icon"
              whileHover={{
                rotate: 360,
                scale: 1.15,
              }}
              transition={{
                duration: .8,
              }}
            >
              <i className="fa-brands fa-instagram"></i>
            </motion.div>

            <h3>Follow on Instagram</h3>

            <p>{data.instagramUsername}</p>

            <span className="card-action">
              Visit Profile →
            </span>

          </motion.a>

          <motion.div
            variants={item}
            whileHover={{
              y: -12,
              scale: 1.04,
              boxShadow: "0 20px 40px rgba(0,0,0,.15)",
            }}
            className="contact-card info-card"
          >

            <motion.div
              className="card-icon"
              animate={{
                rotate: [0,10,-10,0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
            >
              <i className="fa-solid fa-clock"></i>
            </motion.div>

            <h3>Baking Hours</h3>

            <p>{data.workingDays}: {formatTime(data.openingTime)} - {formatTime(data.closingTime)}</p>

            {/* DYNAMIC OPEN/CLOSE STATUS */}
            <span 
              className="card-status" 
              style={{ 
                background: data.isClosedToday ? '#ffe6e6' : '#e6ffed', 
                color: data.isClosedToday ? '#d32f2f' : '#28a745' 
              }}
            >
              {data.isClosedToday ? 'Closed Today' : 'Open Today'}
            </span>

          </motion.div>

        </motion.section>
        
        {/* Inquiry Form */}

        <motion.section
          className="inquiry-form-section"
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Send Us a Quick Message
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: .2 }}
          >
            Fill in your details and send it directly to our WhatsApp.
          </motion.p>

          <form
            onSubmit={handleFormSubmit}
            className="inquiry-form"
          >

            <motion.div
              className="form-group"
              whileHover={{ scale: 1.02 }}
            >
              <label>Your Name</label>

              <motion.input
                whileFocus={{
                  scale: 1.02,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                }}
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </motion.div>

            <motion.div
              className="form-group"
              whileHover={{ scale: 1.02 }}
            >
              <label>Phone Number</label>

              <motion.input
                whileFocus={{
                  scale: 1.02,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                }}
                type="tel"
                name="phone"
                placeholder="Enter your mobile number"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </motion.div>

            <motion.div
              className="form-group"
              whileHover={{ scale: 1.02 }}
            >
              <label>Message / Cake Query</label>

              <motion.textarea
                whileFocus={{
                  scale: 1.02,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                }}
                rows="4"
                name="message"
                placeholder="Need 2kg Chocolate Cake for Birthday..."
                value={formData.message}
                onChange={handleInputChange}
                required
              />
            </motion.div>

            <motion.button
              type="submit"
              className="submit-btn"
              whileHover={{
                scale: 1.05,
                y: -4,
                boxShadow: "0 12px 30px rgba(37,211,102,.35)",
              }}
              whileTap={{
                scale: .95,
              }}
            >
              <motion.i
                className="fa-brands fa-whatsapp"
                animate={{
                  rotate: [0, 12, -12, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                }}
              />

              Send via WhatsApp
            </motion.button>

          </form>
        </motion.section>

        {/* Location */}

        <motion.section
          className="location-section"
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: .8,
          }}
        >
          <motion.div
            className="location-header"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>
              <i className="fa-solid fa-location-dot"></i>
              {" "}
              Visit Our Bakery
            </h2>

            <p>
              Paharganj Second Krishi Mandi,
              Mandor Road, Jodhpur
            </p>

          </motion.div>

          <motion.div
            className="map-wrapper"
            whileHover={{
              scale: 1.02,
              boxShadow:
                "0 25px 45px rgba(0,0,0,.18)",
            }}
            transition={{
              type: "spring",
              stiffness: 120,
            }}
          >
            <iframe
              title="Kirti Bakers Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d894.0085731845344!2d73.04431815427645!3d26.32538904147774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39418d0050f26bd5%3A0x192f6b49778e3344!2sPaharganj%202%20Mandore%20road%20jodhpur!5e0!3m2!1sen!2sin!4v1785229726754!5m2!1sen!2sin"
              width="100%"
              height="350"
              style={{
                border: 0,
                borderRadius: "12px",
              }}
              loading="lazy"
              allowFullScreen
            ></iframe>
          </motion.div>

        </motion.section>

      </div>
    </motion.div>
  );
};

export default Contact;