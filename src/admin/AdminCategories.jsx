import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminCategories.css';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentCategoryId, setCurrentCategoryId] = useState(null);
  
  const [formData, setFormData] = useState({
    categoryName: ''
  });

  // Base API URL for categories (Adjust if your route is different)
  const CATEGORIES_API_URL = 'https://bakery-api-jxwt.onrender.com/api/categories'; 

  useEffect(() => {
    fetchCategories();
  }, []);

  // 1. FETCH ALL CATEGORIES
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await axios.get(CATEGORIES_API_URL, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.data.success) {
        setCategories(res.data.data);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  // ----- Modal Handlers -----
  const openAddModal = () => {
    setEditMode(false);
    setFormData({ categoryName: '' });
    setShowModal(true);
  };

  const openEditModal = (category) => {
    setEditMode(true);
    setCurrentCategoryId(category._id);
    setFormData({ categoryName: category.categoryName });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 2. ADD & UPDATE CATEGORY SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.categoryName.trim()) {
      alert("Category name cannot be empty");
      return;
    }

    try {
      const token = localStorage.getItem('adminToken');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (editMode) {
        // Update API Call
        const res = await axios.put(`${CATEGORIES_API_URL}/update/${currentCategoryId}`, formData, config);
        if (res.data.success) {
          alert('Category updated successfully!');
        }
      } else {
        // Add API Call
        const res = await axios.post(`${CATEGORIES_API_URL}/add`, formData, config);
        if (res.data.success) {
          alert('Category added successfully!');
        }
      }
      
      setShowModal(false);
      fetchCategories(); // Refresh list
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Error saving category');
    }
  };

  // 3. TOGGLE CATEGORY STATUS (Active/Inactive)
  const handleToggleStatus = async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await axios.put(`${CATEGORIES_API_URL}/toggle/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.data.success) {
        fetchCategories(); // Refresh list to show updated status
      }
    } catch (error) {
      console.error("Error toggling status:", error);
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="admin-categories-container">
      <div className="admin-page-header">
        <h2>Manage Categories</h2>
        <button className="add-primary-btn" onClick={openAddModal}>
          <i className="fa-solid fa-plus"></i> Add New Category
        </button>
      </div>

      <div className="admin-table-wrapper">
        {loading ? (
          <p className="loading-text">Loading Categories...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Category Name</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center' }}>No categories found.</td>
                </tr>
              ) : (
                categories.map((cat, index) => (
                  <tr key={cat._id}>
                    <td>{index + 1}</td>
                    <td><strong>{cat.categoryName}</strong></td>
                    <td>
                      <span className={`status-badge ${cat.isActive ? 'available' : 'out-stock'}`}>
                        {cat.isActive ? '🟢 Active' : '🔴 Hidden'}
                      </span>
                    </td>
                    <td className="table-actions">
                      <button 
                        className="icon-btn edit" 
                        title="Edit Category"
                        onClick={() => openEditModal(cat)}
                      >
                        <i className="fa-solid fa-pen"></i>
                      </button>
                      
                      <button 
                        className={`icon-btn ${cat.isActive ? 'delete' : 'success'}`} 
                        title={cat.isActive ? "Hide Category" : "Show Category"}
                        onClick={() => handleToggleStatus(cat._id)}
                      >
                        <i className={`fa-solid ${cat.isActive ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal Popup */}
      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-box category-modal">
            <div className="modal-header">
              <h3>{editMode ? 'Edit Category' : 'Add New Category'}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label>Category Name</label>
                <input 
                  type="text" 
                  name="categoryName" 
                  placeholder="e.g., Birthday Cakes"
                  value={formData.categoryName} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-btn">{editMode ? 'Update' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;