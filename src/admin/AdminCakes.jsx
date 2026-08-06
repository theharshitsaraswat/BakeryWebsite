import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminCakes.css';

const AdminCakes = () => {
  const [cakes, setCakes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentCakeId, setCurrentCakeId] = useState(null);

  // API URLs (Change port if your backend runs on a different one)
  const CAKES_API_URL = 'https://bakery-api-jxwt.onrender.com/api/cakes';
  const CATEGORIES_API_URL = 'https://bakery-api-jxwt.onrender.com/api/categories';

  // Form State matching your backend schema requirements
  const [formData, setFormData] = useState({
    cakeName: '',
    category: '',
    flavour: '',
    description: '',
    isAvailable: true,
    weights: [{ weight: '500 gm', price: '' }],
    images: []
  });

  useEffect(() => {
    fetchData();
  }, []);

  // 1. FETCH API: Get all cakes and categories
  const fetchData = async () => {
    setLoading(true);
    try {
      // 1. LocalStorage se Admin Token nikalein (Jo login ke time save hua tha)
      const token = localStorage.getItem('adminToken');

      // 2. API Request me Authorization Header add karein
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      // 3. API hit karein
      const [cakesRes, catRes] = await Promise.all([
        axios.get('https://bakery-api-jxwt.onrender.com/api/cakes', config),
        axios.get('https://bakery-api-jxwt.onrender.com/api/categories', config)
      ]);

      // 🐛 DEBUGGING: Dekhein backend ne kya bheja hai
      console.log("Cakes API Response:", cakesRes.data);
      console.log("Categories API Response:", catRes.data);

      if (cakesRes.data.success) {
        setCakes(cakesRes.data.data);
      }
      if (catRes.data.success) {
        setCategories(catRes.data.data);
      }
    } catch (error) {
      // 🚨 Error pakadne ke liye detailed log
      console.error("API Fetch Error:", error.response || error);
      alert(`Failed to load data: ${error.response?.status} - ${error.response?.statusText || 'Server Error'}`);
    } finally {
      setLoading(false);
    }
  };

  // ----- Form Field Handlers -----
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleWeightChange = (index, field, value) => {
    const newWeights = [...formData.weights];
    newWeights[index][field] = field === 'price' ? Number(value) : value; // Ensure price is number
    setFormData({ ...formData, weights: newWeights });
  };

  const addWeightRow = () => {
    setFormData({ ...formData, weights: [...formData.weights, { weight: '', price: '' }] });
  };

  const removeWeightRow = (index) => {
    const newWeights = [...formData.weights];
    newWeights.splice(index, 1);
    setFormData({ ...formData, weights: newWeights });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, images: [...e.target.files] });
  };

  // ----- Modal Controls -----
  const openAddModal = () => {
    setEditMode(false);
    setFormData({
      cakeName: '',
      category: categories.length > 0 ? categories[0]._id : '',
      flavour: '',
      description: '',
      isAvailable: true,
      weights: [{ weight: '500 gm', price: '' }],
      images: []
    });
    setShowModal(true);
  };

  // ----- Edit Cake (Open Modal with Data) -----
  // ----- Edit Cake (Open Modal with FULL Data Pre-filled) -----
  const openEditModal = async (cake) => {
    setEditMode(true);
    setCurrentCakeId(cake._id);
    
    try {
      // Cake ki poori details public API se fetch kar rahe hain pre-fill karne ke liye
      const res = await axios.get(`https://bakery-api-jxwt.onrender.com/api/public/cakes/${cake.cakeSlug}`);
      
      if (res.data.success) {
        const fullCake = res.data.data;
        setFormData({
          cakeName: fullCake.cakeName,
          category: fullCake.category?._id || fullCake.category,
          flavour: fullCake.flavour || '',
          description: fullCake.description || '',
          isAvailable: fullCake.isAvailable,
          weights: fullCake.weights || [{ weight: '500 gm', price: '' }],
          images: [] // Image field jaanbuz kar empty rakha hai taaki new upload kar sakein
        });
        setShowModal(true);
      }
    } catch (error) {
      console.error("Error fetching full cake details:", error);
      alert("Failed to load cake details for editing.");
    }
  };

  // ----- Delete Cake API Call -----
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this cake? This action cannot be undone.")) {
      try {
        const token = localStorage.getItem('adminToken');
        const res = await axios.delete(`${CAKES_API_URL}/delete/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (res.data.success) {
          alert("Cake deleted successfully!");
          fetchData(); // Refresh the table
        }
      } catch (error) {
        console.error("Error deleting cake:", error);
        alert(error.response?.data?.message || "Failed to delete cake");
      }
    }
  };

  // 2. POST API: Add a new cake
  // ----- POST API: Add or Update Cake -----
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Image Validation: Max 4 Images allowed
    if (formData.images.length > 4) {
      alert("You can only upload a maximum of 4 images.");
      return;
    }

    const submitData = new FormData();
    submitData.append('cakeName', formData.cakeName);
    submitData.append('category', formData.category);
    submitData.append('flavour', formData.flavour);
    submitData.append('description', formData.description);
    submitData.append('isAvailable', formData.isAvailable);
    submitData.append('weights', JSON.stringify(formData.weights));

    // Image Logic: Optional on Edit, Required on Add
    if (formData.images && formData.images.length > 0) {
      for (let i = 0; i < formData.images.length; i++) {
        submitData.append('images', formData.images[i]); 
      }
    } else {
      // Agar Edit mode nahi hai aur image bhi nahi hai, tabhi alert do
      if (!editMode) {
        alert("Please upload at least 1 image (Max 4).");
        return;
      }
    }

    try {
      const token = localStorage.getItem('adminToken');

      if (editMode) {
        // UPDATE API CALL
        const res = await axios.put(`${CAKES_API_URL}/update/${currentCakeId}`, submitData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
          }
        });

        if (res.data.success) {
          alert('Cake updated successfully!');
          setShowModal(false);
          fetchData(); // Refresh table
        }
      } else {
        // ADD API CALL
        const res = await axios.post(`${CAKES_API_URL}/add`, submitData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
          }
        });

        if (res.data.success) {
          alert('Cake added successfully!');
          setShowModal(false);
          fetchData();
        }
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Error saving cake');
    }
  };

  return (
    <div className="admin-cakes-container">
      <div className="admin-page-header">
        <h2>Manage Cakes Inventory</h2>
        <button className="add-primary-btn" onClick={openAddModal}>
          <i className="fa-solid fa-plus"></i> Add New Cake
        </button>
      </div>

      <div className="admin-table-wrapper">
        {loading ? (
          <p className="loading-text">Loading Cakes Data...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Cake Name</th>
                <th>Category</th>
                <th>Starting Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cakes.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center' }}>No cakes found. Start adding!</td>
                </tr>
              ) : (
                cakes.map((cake) => {
                  // Format image URL properly
                  const imageUrl = cake.image
                    ? (cake.image.startsWith('http') ? cake.image : `https://bakery-api-jxwt.onrender.com/${cake.image}`)
                    : 'https://via.placeholder.com/50?text=No+Image';

                  return (
                    <tr key={cake._id}>
                      <td><img src={imageUrl} alt={cake.cakeName} className="table-thumbnail" /></td>
                      <td><strong>{cake.cakeName}</strong></td>
                      <td>{cake.category?.categoryName || 'Unknown'}</td>
                      <td>₹{cake.startingPrice}</td>
                      <td>
                        <span className={`status-badge ${cake.isAvailable ? 'available' : 'out-stock'}`}>
                          {cake.isAvailable ? '🟢 Available' : '🔴 Out of Stock'}
                        </span>
                      </td>
                      <td className="table-actions">
                        <button
                          className="icon-btn edit"
                          title="Edit"
                          onClick={() => openEditModal(cake)}
                        >
                          <i className="fa-solid fa-pen"></i>
                        </button>

                        <button
                          className="icon-btn delete"
                          title="Delete"
                          onClick={() => handleDelete(cake._id)}
                        >
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-box">
            <div className="modal-header">
              <h3>{editMode ? 'Edit Cake' : 'Add New Cake'}</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}><i className="fa-solid fa-xmark"></i></button>
            </div>

            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Cake Name</label>
                  <input type="text" name="cakeName" value={formData.cakeName} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" value={formData.category} onChange={handleInputChange} required>
                    <option value="" disabled>Select Category</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.categoryName}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Flavour</label>
                <input type="text" name="flavour" placeholder="e.g., Rich Chocolate" value={formData.flavour} onChange={handleInputChange} required />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea name="description" rows="3" value={formData.description} onChange={handleInputChange} required></textarea>
              </div>

              <div className="form-group dynamic-weights-section">
                <label>Available Weights & Pricing</label>
                {formData.weights.map((w, index) => (
                  <div key={index} className="weight-row">
                    <input type="text" placeholder="Weight (e.g. 500 gm)" value={w.weight} onChange={(e) => handleWeightChange(index, 'weight', e.target.value)} required />
                    <input type="number" placeholder="Price (₹)" value={w.price} onChange={(e) => handleWeightChange(index, 'price', e.target.value)} required />
                    {formData.weights.length > 1 && (
                      <button type="button" className="remove-weight-btn" onClick={() => removeWeightRow(index)}><i className="fa-solid fa-minus"></i></button>
                    )}
                  </div>
                ))}
                <button type="button" className="add-weight-btn" onClick={addWeightRow}>+ Add Another Weight</button>
              </div>

              <div className="form-group">
                <label>Upload Images</label>
                <input type="file" name="images" multiple accept="image/*" onChange={handleImageChange} required={!editMode} />
              </div>

              <div className="form-group check-group">
                <label>
                  <input type="checkbox" name="isAvailable" checked={formData.isAvailable} onChange={handleInputChange} />
                  Available In Stock
                </label>
              </div>

              <div className="modal-footer">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-btn">{editMode ? 'Update Cake' : 'Save Cake'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCakes;