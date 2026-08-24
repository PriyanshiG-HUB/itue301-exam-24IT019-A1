import React, { useState, useEffect } from 'react';

const AdminPanel = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/v1/restaurants');
        const data = await res.json();
        setRestaurants(data.restaurants || []);
      } catch (err) {
        console.error('Error fetching admin data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  return (
    <div className="admin-panel-container">
      <div className="page-header">
        <h1>⚙️ QuickBite Admin Panel</h1>
        <p>System Overview & Restaurant Operations Dashboard (Lazy Loaded)</p>
      </div>

      <div className="admin-stats-grid">
        <div className="stat-card">
          <h3>Total Restaurants</h3>
          <p className="stat-number">{loading ? '...' : restaurants.length}</p>
        </div>
        <div className="stat-card">
          <h3>Open Now</h3>
          <p className="stat-number">
            {loading ? '...' : restaurants.filter((r) => r.isOpen).length}
          </p>
        </div>
        <div className="stat-card">
          <h3>Closed</h3>
          <p className="stat-number">
            {loading ? '...' : restaurants.filter((r) => !r.isOpen).length}
          </p>
        </div>
        <div className="stat-card">
          <h3>System Status</h3>
          <p className="stat-number status-ok">Active 🟢</p>
        </div>
      </div>

      <div className="card admin-table-card">
        <h2>Registered Restaurants</h2>
        {loading ? (
          <p>Loading restaurant records...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Restaurant Name</th>
                <th>Cuisine</th>
                <th>Rating</th>
                <th>Operational Status</th>
              </tr>
            </thead>
            <tbody>
              {restaurants.map((r) => (
                <tr key={r._id}>
                  <td><strong>{r.name}</strong></td>
                  <td>{r.cuisine}</td>
                  <td>⭐ {r.rating} / 5</td>
                  <td>
                    <span
                      className={`status-badge ${r.isOpen ? 'status-open' : 'status-closed'}`}
                    >
                      {r.isOpen ? 'Open Now' : 'Closed'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
