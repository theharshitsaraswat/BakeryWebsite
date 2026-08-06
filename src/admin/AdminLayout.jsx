import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import './AdminLayout.css';

const AdminLayout = () => {
  const navigate = useNavigate();
  const adminData = JSON.parse(localStorage.getItem('adminData'));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Protect Route: Agar token nahi hai toh wapas login pe bhej do
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
    navigate('/admin');
  };

  return (
      
    <div className="admin-layout">
      {/* Left Sidebar */}
      {sidebarOpen && (
        <div
        className="sidebar-overlay"
        onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? "show" : ""}`}>
        <div className="sidebar-brand">

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

          <h2>
            Kirti <span>Bakers</span>
          </h2>

          <span className="badge">Admin Panel</span>

        </div>

        <nav className="sidebar-nav">
          <NavLink to="/admin/dashboard" end className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-house"></i> Home
          </NavLink>
          <NavLink to="/admin/dashboard/cakes" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-cake-candles"></i> Cakes
          </NavLink>
          <NavLink to="/admin/dashboard/categories" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-layer-group"></i> Categories
          </NavLink>
          <NavLink to="/admin/dashboard/about" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-circle-info"></i> About
          </NavLink>
          <NavLink to="/admin/dashboard/contact" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-phone"></i> Contact
          </NavLink>
          <NavLink
            to="/admin/dashboard/customers"
            className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} onClick={() => setSidebarOpen(false)}
          >
            <i className="fa-solid fa-users"></i> Customers
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <i className="fa-solid fa-arrow-right-from-bracket"></i> Logout
          </button>
        </div>
        
      </aside>

      {/* Right Main Content Area */}
      <main className="admin-main">
        {/* Top Header */}
        <header className="admin-header">
          <button
            className="menu-btn"
            onClick={() => setSidebarOpen(true)}
          >
            <i className="fa-solid fa-bars"></i>
          </button>
          <div className="header-title">
            <h3>Dashboard Overview</h3>
          </div>
          <div className="header-profile">
            <span className="admin-name">Hi, {adminData?.name || 'Admin'}</span>
            <div className="admin-avatar">
              <i className="fa-solid fa-user-tie"></i>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content Renders Here */}
        <div className="admin-content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;