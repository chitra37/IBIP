import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';
import logo from '/images/logo.png'; // Place your logo in src/assets/

const Header = ({ showSearch = false, search = '', setSearch = () => {}, username = '', onLogout }) => {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-left" onClick={() => navigate('/')}> 
        <img src={logo} alt="Pure & Plush Logo" className="header-logo" />
        <h1 className="header-title">Pure & Plush Skincare</h1>
      </div>

      {showSearch && (
        <input
          type="text"
          className="search-bar"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}
    </header>
  );
};

export default Header;
