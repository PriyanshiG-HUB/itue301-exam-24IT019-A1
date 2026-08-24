import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { customer, token, logout } = useContext(AuthContext);

  return (
    <header className="navbar-container">
      <div className="navbar-brand">
        <NavLink to="/" className="brand-logo">
          🍔 QuickBite
        </NavLink>
      </div>
      <nav className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          end
        >
          Home
        </NavLink>
        <NavLink
          to="/restaurants"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Restaurants
        </NavLink>
        <NavLink
          to="/order"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Order
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Admin
        </NavLink>
      </nav>
      <div className="navbar-auth">
        {token && customer ? (
          <div className="user-section">
            <span className="user-greeting">Hi, {customer.name}</span>
            <button onClick={logout} className="btn-logout">
              Logout
            </button>
          </div>
        ) : (
          <span className="guest-badge">Guest Mode</span>
        )}
      </div>
    </header>
  );
};

export default Navbar;
