import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminContact.css'; // Linking the external CSS

const AdminContact = () => {
    const [formData, setFormData] = useState({
        whatsappNumber: '',
        whatsappDescription: '',
        phoneNumber: '',
        instagramUrl: '',
        instagramUsername: '',
        workingDays: '',
        openingTime: '',
        closingTime: '',
        isClosedToday: false
    });

    const [isUpdate, setIsUpdate] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const API_URL = 'https://bakery-api-jxwt.onrender.com/api/contact';

    useEffect(() => {
        fetchContactData();
    }, []);

    const fetchContactData = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const res = await axios.get(API_URL, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            if (res.data.success && res.data.data) {
                setFormData({
                    ...res.data.data,
                    isClosedToday: res.data.data.isClosedToday || false
                });
                setIsUpdate(true); // Data exists, so we will use PUT
            }
        } catch (error) {
            if (error.response && error.response.status === 404) {
                console.log("No existing contact data found. Ready to create new.");
                setIsUpdate(false);
            } else {
                console.error("Error fetching contact data:", error);
            }
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const token = localStorage.getItem('adminToken');
            const config = {
                headers: { Authorization: `Bearer ${token}` }
            };

            let res;
            if (isUpdate) {
                res = await axios.put(API_URL, formData, config);
            } else {
                res = await axios.post(API_URL, formData, config);
                setIsUpdate(true);
            }

            if (res.data.success) {
                setMessage('Contact details saved successfully! ✅');
                window.scrollTo(0, 0);
            }
        } catch (error) {
            setMessage('Error saving data: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-cakes-container admin-contact-container">
            <div className="admin-page-header">
                <h2>Manage Contact Details</h2>
                <p>Update your bakery's contact info, timings, and social links.</p>
            </div>

            {message && (
                <div className={`admin-message-box ${message.includes('Error') ? 'error' : 'success'}`}>
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="admin-contact-form">

                {/* --- PHONE & WHATSAPP --- */}
                <h3 className="admin-section-title">1. Contact Numbers</h3>
                <div className="admin-form-grid-2">
                    <div>
                        <label className="admin-label">WhatsApp Number</label>
                        <input type="text" name="whatsappNumber" value={formData.whatsappNumber} onChange={handleInputChange} className="admin-input" placeholder="e.g. +919876543210" required />
                    </div>
                    <div>
                        <label className="admin-label">Phone Number (Calling)</label>
                        <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="admin-input" placeholder="e.g. +919876543210" required />
                    </div>
                    <div className="admin-form-full-width">
                        <label className="admin-label">WhatsApp Welcome Message (Description)</label>
                        <textarea name="whatsappDescription" value={formData.whatsappDescription} onChange={handleInputChange} className="admin-textarea" rows="2" placeholder="e.g. Hello Kirti Bakers! I want to inquire about a cake."></textarea>
                    </div>
                </div>

                {/* --- SOCIAL MEDIA --- */}
                <h3 className="admin-section-title">2. Social Media</h3>
                <div className="admin-form-grid-2">
                    <div>
                        <label className="admin-label">Instagram Username</label>
                        <input type="text" name="instagramUsername" value={formData.instagramUsername} onChange={handleInputChange} className="admin-input" placeholder="e.g. @shree_arihant_bakers" required />
                    </div>
                    <div>
                        <label className="admin-label">Instagram URL</label>
                        <input type="url" name="instagramUrl" value={formData.instagramUrl} onChange={handleInputChange} className="admin-input" placeholder="https://instagram.com/..." required />
                    </div>
                </div>

                {/* --- TIMINGS --- */}
                <h3 className="admin-section-title">3. Bakery Timings</h3>
                <div className="admin-form-grid-3">
                    <div>
                        <label className="admin-label">Working Days</label>
                        <input type="text" name="workingDays" value={formData.workingDays} onChange={handleInputChange} className="admin-input" placeholder="e.g. Monday - Sunday" required />
                    </div>
                    <div>
                        <label className="admin-label">Opening Time</label>
                        <input type="time" name="openingTime" value={formData.openingTime} onChange={handleInputChange} className="admin-input" required />
                    </div>
                    <div>
                        <label className="admin-label">Closing Time</label>
                        <input type="time" name="closingTime" value={formData.closingTime} onChange={handleInputChange} className="admin-input" required />
                    </div>
                </div>

                {/* --- MARK AS CLOSED CHECKBOX --- */}
                <div className="admin-checkbox-container">
                    <input
                        type="checkbox"
                        name="isClosedToday"
                        checked={formData.isClosedToday}
                        onChange={(e) => setFormData({ ...formData, isClosedToday: e.target.checked })}
                        className="admin-checkbox"
                    />
                    <label className="admin-checkbox-label" onClick={() => setFormData({ ...formData, isClosedToday: !formData.isClosedToday })}>
                        Mark Bakery as "Closed Today"
                    </label>
                </div>

                <button type="submit" disabled={loading} className="admin-submit-btn">
                    {loading ? 'Saving...' : (isUpdate ? 'Update Contact Details' : 'Save Contact Details')}
                </button>
            </form>
        </div>
    );
};

export default AdminContact;