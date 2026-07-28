import React from 'react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  const phoneNumber = "+919529054300"; // Aapka Bakery WhatsApp Number
  const defaultMessage = encodeURIComponent("Hello Kirti Bakers! I have an inquiry about your cakes.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${defaultMessage}`}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label="Contact on WhatsApp"
    >
      <i className="fa-brands fa-whatsapp"></i>
    </a>
  );
};

export default FloatingWhatsApp;