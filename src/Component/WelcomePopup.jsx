import React, { useState, useEffect } from 'react';
import axios from 'axios'; // <-- Import Axios
import './WelcomePopup.css';

const WelcomePopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false); // Loader state
  const [formData, setFormData] = useState({
    name: '', email: '', mobile: '', altMobile: '', dob: '', anniversary: ''
  });

  useEffect(() => {
    const hasFilled = localStorage.getItem('hasFilledWelcomeForm');
    if (!hasFilled) {
      const timer = setTimeout(() => setShowPopup(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.mobile.length !== 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    try {
      // 🚀 Hit the Add Customer API
      const res = await axios.post('https://bakery-api-jxwt.onrender.com/api/customers/add', {
        name: formData.name,
        email: formData.email,
        mobile: formData.mobile,
        alternateMobile: formData.altMobile,
        dob: formData.dob,
        anniversaryDate: formData.anniversary || null
      });

      if (res.data.success) {
        localStorage.setItem('hasFilledWelcomeForm', 'true');
        setShowPopup(false);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!showPopup) return null;

  return (
    <div className="welcome-popup-overlay">
      <div className="welcome-popup-box">
        <div className="popup-header">
          <h2>Welcome to Kirti Bakers! 🎂</h2>
          <p>Get 10% OFF on your first order! Join our family to unlock the website.</p>
        </div>

        <form onSubmit={handleSubmit} className="welcome-form">
          <div className="form-group">
            <label>Full Name *</label>
            <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Enter your name" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mobile Number *</label>
              <input type="tel" name="mobile" required value={formData.mobile} onChange={handleChange} placeholder="10-digit number" />
            </div>
            <div className="form-group">
              <label>Alt. Mobile (Optional)</label>
              <input type="tel" name="altMobile" value={formData.altMobile} onChange={handleChange} placeholder="Optional" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date of Birth *</label>
              <input type="date" name="dob" required value={formData.dob} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Anniversary (Optional)</label>
              <input type="date" name="anniversary" value={formData.anniversary} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address (Optional)</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
          </div>

          <button type="submit" className="unlock-btn" disabled={loading}>
            {loading ? 'Unlocking...' : 'Unlock Website'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default WelcomePopup;