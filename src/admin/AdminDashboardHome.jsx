import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboardHome.css'; // Link to the new external CSS

const AdminDashboardHome = () => {
  const [summary, setSummary] = useState({
    totalCustomers: 0,
    newCustomers: 0,
    totalWhatsappMessages: 0,
    upcomingBirthdays: 0,
    upcomingAnniversaries: 0
  });
  
  const [birthdays, setBirthdays] = useState([]);
  const [anniversaries, setAnniversaries] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Tab State: 'birthdays' ya 'anniversaries'
  const [activeTab, setActiveTab] = useState('birthdays'); 

  const API_BASE = 'https://bakery-api-jxwt.onrender.com/api'; 

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const headers = { Authorization: `Bearer ${token}` };

      const [summaryRes, bdayRes, annivRes] = await Promise.all([
        axios.get(`${API_BASE}/dashboard/summary`, { headers }),
        axios.get(`${API_BASE}/customers/upcoming-birthdays`, { headers }),
        axios.get(`${API_BASE}/customers/upcoming-anniversaries`, { headers })
      ]);

      if (summaryRes.data.success) setSummary(summaryRes.data.data);
      if (bdayRes.data.success) setBirthdays(bdayRes.data.data);
      if (annivRes.data.success) setAnniversaries(annivRes.data.data);

    } catch (error) {
      console.error("Error fetching dashboard data", error);
    } finally {
      setLoading(false);
    }
  };

  const sendWhatsApp = (mobile, name, type, ageOrYears) => {
    let message = "";
    if (type === 'birthday') {
      message = `Hello ${name}! Kirti Bakers wishes you an advance Happy ${ageOrYears}th Birthday! 🎂 Make your day special with a 15% discount on your cake order.`;
    } else {
      message = `Hello ${name}! Kirti Bakers wishes you an advance Happy ${ageOrYears}th Anniversary! 🎉 Celebrate your special day with our premium cakes.`;
    }
    const waUrl = `https://wa.me/91${mobile}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  const formatDate = (dateString) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
  };

  if (loading) return <div className="admin-cakes-container"><p>Loading Dashboard...</p></div>;

  return (
    <div className="admin-cakes-container admin-dashboard-container">
      <div className="admin-page-header">
        <h2>Dashboard Overview</h2>
        <p>Manage your customers and upcoming events.</p>
      </div>

      {/* 📊 4 SUMMARY CARDS */}
      <div className="summary-cards-grid">
        <div className="stat-card">
          <h2 className="text-dark">{summary.totalCustomers}</h2>
          <p>Total Customers</p>
        </div>
        <div className="stat-card">
          <h2 className="text-red">{summary.newCustomers}</h2>
          <p>New Customers (Today)</p>
        </div>
        <div className="stat-card">
          <h2 className="text-blue">{summary.upcomingBirthdays}</h2>
          <p>Upcoming Birthdays</p>
        </div>
        <div className="stat-card">
          <h2 className="text-green">{summary.upcomingAnniversaries}</h2>
          <p>Upcoming Anniversaries</p>
        </div>
      </div>

      {/* 🔄 TABS SECTION */}
      <div className="tabs-container">
        <button 
          onClick={() => setActiveTab('birthdays')}
          className={`tab-btn ${activeTab === 'birthdays' ? 'active' : 'inactive'}`}
        >
          🎂 Upcoming Birthdays
        </button>
        <button 
          onClick={() => setActiveTab('anniversaries')}
          className={`tab-btn ${activeTab === 'anniversaries' ? 'active' : 'inactive'}`}
        >
          🎉 Upcoming Anniversaries
        </button>
      </div>

      {/* 📋 TABLE WIDGET (Dynamic based on Tab) */}
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Main Mobile</th>
              <th>Alternate Mobile</th>
              <th>{activeTab === 'birthdays' ? 'DOB' : 'Anniversary Date'}</th>
              <th>{activeTab === 'birthdays' ? 'Turning Age' : 'Years Completed'}</th>
              <th>Days Left</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {activeTab === 'birthdays' ? (
              birthdays.length > 0 ? (
                birthdays.map(b => (
                  <tr key={b._id}>
                    <td><strong>{b.name}</strong></td>
                    <td>{b.mobile}</td>
                    <td>{b.alternateMobile || 'N/A'}</td>
                    <td>{formatDate(b.dob)}</td>
                    <td>{b.age} Years</td>
                    <td>
                      <span className={`status-badge ${b.daysLeft === 0 ? 'today' : 'available'}`}>
                        {b.daysLeft === 0 ? 'Today!' : `${b.daysLeft} days`}
                      </span>
                    </td>
                    <td className="table-actions">
                      <button onClick={() => sendWhatsApp(b.mobile, b.name, 'birthday', b.age)} className="wa-send-btn">
                        <i className="fa-brands fa-whatsapp"></i> Send Msg
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="text-center">No upcoming birthdays in next 30 days.</td></tr>
              )
            ) : (
              anniversaries.length > 0 ? (
                anniversaries.map(a => (
                  <tr key={a._id}>
                    <td><strong>{a.name}</strong></td>
                    <td>{a.mobile}</td>
                    <td>{a.alternateMobile || 'N/A'}</td>
                    <td>{formatDate(a.anniversaryDate)}</td>
                    <td>{a.yearsCompleted} Years</td>
                    <td>
                      <span className={`status-badge ${a.daysLeft === 0 ? 'today' : 'available'}`}>
                        {a.daysLeft === 0 ? 'Today!' : `${a.daysLeft} days`}
                      </span>
                    </td>
                    <td className="table-actions">
                      <button onClick={() => sendWhatsApp(a.mobile, a.name, 'anniversary', a.yearsCompleted)} className="wa-send-btn">
                        <i className="fa-brands fa-whatsapp"></i> Send Msg
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="7" className="text-center">No upcoming anniversaries in next 30 days.</td></tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboardHome;