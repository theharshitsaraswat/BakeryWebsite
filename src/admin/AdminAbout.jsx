import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminAbout.css'; 

const AdminAbout = () => {
  const [formData, setFormData] = useState({
    journeyParagraph1: '',
    journeyParagraph2: '',
    ownerBio: '',
    instagramUrl: '',
    whatsappNumber: '',
    phoneNumber: '',
    marqueeText: '',
    isMarqueeActive: true
  });

  const [ownerImageFile, setOwnerImageFile] = useState(null);
  const [ownerImagePreview, setOwnerImagePreview] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const API_URL = 'https://bakery-api-jxwt.onrender.com/api/about';
  const IMAGE_BASE_URL = 'https://bakery-api-jxwt.onrender.com/uploads/'; // Change accordingly

  useEffect(() => {
    fetchAboutData();
  }, []);

  const fetchAboutData = async () => {
    try {
      const res = await axios.get(API_URL);
      if (res.data.success && res.data.data) {
        const data = res.data.data;
        setFormData({
          journeyParagraph1: data.journeyParagraph1 || '',
          journeyParagraph2: data.journeyParagraph2 || '',
          ownerBio: data.ownerBio || '',
          instagramUrl: data.instagramUrl || '',
          whatsappNumber: data.whatsappNumber || '',
          phoneNumber: data.phoneNumber || '',
          marqueeText: data.marqueeText || '',
          isMarqueeActive: data.isMarqueeActive !== undefined ? data.isMarqueeActive : true
        });

        if (data.ownerImage) {
          const imgUrl = data.ownerImage.includes('.') && !data.ownerImage.includes('-')
            ? `/${data.ownerImage}`
            : `${IMAGE_BASE_URL}${data.ownerImage}`;
          setOwnerImagePreview(imgUrl);
        }
      }
    } catch (error) {
      console.error("Error fetching about data:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setOwnerImageFile(file);
      setOwnerImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const token = localStorage.getItem('adminToken');

      // FormData for text + image
      const submitData = new FormData();
      submitData.append('journeyParagraph1', formData.journeyParagraph1);
      submitData.append('journeyParagraph2', formData.journeyParagraph2);
      submitData.append('ownerBio', formData.ownerBio);
      submitData.append('instagramUrl', formData.instagramUrl);
      submitData.append('whatsappNumber', formData.whatsappNumber);
      submitData.append('phoneNumber', formData.phoneNumber);
      submitData.append('marqueeText', formData.marqueeText);
      submitData.append('isMarqueeActive', formData.isMarqueeActive);

      if (ownerImageFile) {
        submitData.append('ownerImage', ownerImageFile);
      }

      const res = await axios.put(`${API_URL}/update`, submitData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      if (res.data.success) {
        setMessage('About page content updated successfully! ✅');
        window.scrollTo(0, 0);
      }
    } catch (error) {
      setMessage('Error updating data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-cakes-container admin-about-container">
      <div className="admin-page-header">
        <h2>Manage About Page Text & Image</h2>
        <p>Update your bakery's story, contact links and owner photo safely.</p>
      </div>

      {message && (
        <div className={`admin-message-box ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-about-form">

        {/* --- OUR STORY SECTION --- */}
        <h3 className="admin-section-title first">1. Our Baking Journey</h3>
        <div className="admin-form-col">
          <div>
            <label className="admin-label">Paragraph 1</label>
            <textarea name="journeyParagraph1" value={formData.journeyParagraph1} onChange={handleInputChange} className="admin-textarea" rows="4" required></textarea>
          </div>
          <div>
            <label className="admin-label">Paragraph 2</label>
            <textarea name="journeyParagraph2" value={formData.journeyParagraph2} onChange={handleInputChange} className="admin-textarea" rows="4" required></textarea>
          </div>
        </div>

        {/* --- OWNER BIO & IMAGE --- */}
        <h3 className="admin-section-title">2. Founder's Quote & Image</h3>
        <div className="admin-form-col">
          <div>
            <label className="admin-label">Owner's Message</label>
            <textarea name="ownerBio" value={formData.ownerBio} onChange={handleInputChange} className="admin-textarea" rows="3" required></textarea>
          </div>
          <div>
            <label className="admin-label">Owner Image</label>
            <input type="file" accept="image/*" onChange={handleFileChange} className="admin-input" />
            {ownerImagePreview && (
              <img src={ownerImagePreview} alt="Owner Preview" className="owner-preview-img" />
            )}
          </div>
        </div>

        {/* --- SOCIAL LINKS --- */}
        <h3 className="admin-section-title">3. Social Media & Contact Links</h3>
        <div className="admin-form-grid-3">
          <div>
            <label className="admin-label">Instagram URL</label>
            <input type="text" name="instagramUrl" value={formData.instagramUrl} onChange={handleInputChange} className="admin-input" placeholder="https://instagram.com/..." required />
          </div>
          <div>
            <label className="admin-label">WhatsApp Number</label>
            <input type="text" name="whatsappNumber" value={formData.whatsappNumber} onChange={handleInputChange} className="admin-input" placeholder="+91..." required />
          </div>
          <div>
            <label className="admin-label">Phone Number (For Calling)</label>
            <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="admin-input" placeholder="+91..." required />
          </div>
        </div>

        {/* --- MARQUEE / DISCOUNT BANNER --- */}
        <h3 className="admin-section-title">4. Announcement Banner (Marquee)</h3>
        <div className="marquee-settings-box">
          <div className="marquee-checkbox-group">
            <input 
              type="checkbox" 
              name="isMarqueeActive" 
              checked={formData.isMarqueeActive} 
              onChange={(e) => setFormData({ ...formData, isMarqueeActive: e.target.checked })}
              className="marquee-checkbox"
            />
            <label className="marquee-label" onClick={() => setFormData({ ...formData, isMarqueeActive: !formData.isMarqueeActive })}>
              Show Marquee Banner on Website
            </label>
          </div>

          <div>
            <label className="admin-label">Scrolling Announcement Text</label>
            <input 
              type="text" 
              name="marqueeText" 
              value={formData.marqueeText} 
              onChange={handleInputChange} 
              className="admin-input" 
              placeholder="e.g. 🎉 Special Offer: Get 10% OFF! 🎉" 
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="admin-submit-btn">
          {loading ? 'Updating...' : 'Update Content'}
        </button>
      </form>
    </div>
  );
};

export default AdminAbout;