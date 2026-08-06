import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminCustomers.css'; 

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', email: '', mobile: '', alternateMobile: '', dob: '', anniversaryDate: '', isActive: true
  });

  const API_URL = 'https://bakery-api-jxwt.onrender.com/api/customers';

  useEffect(() => {
    fetchCustomers();
  }, []);

  // 1. GET ALL CUSTOMERS (Lightweight)
  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) setCustomers(res.data.data);
    } catch (error) {
      console.error("Error fetching customers", error);
    } finally {
      setLoading(false);
    }
  };

  // 2. GET SINGLE CUSTOMER FOR EDIT
  const handleEdit = async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await axios.get(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.data.success) {
        const c = res.data.data;
        setCurrentId(c._id);
        setFormData({
          name: c.name,
          email: c.email || '',
          mobile: c.mobile,
          alternateMobile: c.alternateMobile || '',
          dob: c.dob ? c.dob.split('T')[0] : '',
          anniversaryDate: c.anniversaryDate ? c.anniversaryDate.split('T')[0] : '',
          isActive: c.isActive
        });
        setShowModal(true);
      }
    } catch (error) {
      alert("Failed to fetch customer details.");
    }
  };

  // 3. UPDATE CUSTOMER
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('adminToken');
      const res = await axios.put(`${API_URL}/update/${currentId}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.data.success) {
        alert("Customer updated successfully!");
        setShowModal(false);
        fetchCustomers();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Update failed.");
    }
  };

  // 4. DELETE CUSTOMER
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      try {
        const token = localStorage.getItem('adminToken');
        await axios.delete(`${API_URL}/delete/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchCustomers();
      } catch (error) {
        alert("Delete failed.");
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  // Helper to format date for Table
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  return (
    <div className="admin-customers-container">
      <div className="admin-page-header">
        <h2>Manage Customers</h2>
        <p>Total Customers: {customers.length}</p>
      </div>

      <div className="admin-table-wrapper">
        {loading ? <p>Loading...</p> : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile</th>
                <th>DOB</th>
                <th>Anniversary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c._id}>
                  <td><strong>{c.name}</strong></td>
                  <td>{c.mobile}</td>
                  <td>{formatDate(c.dob)}</td>
                  <td>{formatDate(c.anniversaryDate)}</td>
                  <td>
                    <span className={`status-badge ${c.isActive ? 'available' : 'out-stock'}`}>
                      {c.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="table-actions">
                    <button className="icon-btn edit" onClick={() => handleEdit(c._id)}><i className="fa-solid fa-pen"></i></button>
                    <button className="icon-btn delete" onClick={() => handleDelete(c._id)}><i className="fa-solid fa-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* EDIT MODAL */}
      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-box">
            <div className="modal-header">
              <h3>Edit Customer Details</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}><i className="fa-solid fa-xmark"></i></button>
            </div>
            
            <form onSubmit={handleUpdate} className="admin-form">
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Mobile</label>
                  <input type="text" name="mobile" value={formData.mobile} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Alternate Mobile</label>
                  <input type="text" name="alternateMobile" value={formData.alternateMobile} onChange={handleInputChange} />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>DOB</label>
                  <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Anniversary</label>
                  <input type="date" name="anniversaryDate" value={formData.anniversaryDate} onChange={handleInputChange} />
                </div>
              </div>

              <div className="form-group check-group">
                <label>
                  <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleInputChange} />
                  Active Customer
                </label>
              </div>

              <div className="modal-footer">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-btn">Update Details</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCustomers;