import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './AdminLogin.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('admin@skincare.com');
  const [password, setPassword] = useState('admin123');
  const navigate = useNavigate();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/admin/login', { email, password });
      const { token, admin } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(admin));
      navigate('/admin');
    } catch (err) {
      alert('Invalid admin credentials.');
    }
  };

  return (
    <div className="admin-login-container">
      {/* Logo and Back to Home Link */}
      <img src="/images/logo.png" alt="Pure & Plush Skincare" className="admin-logo" />
      <Link to="/" className="back-home-link">← Back to Home</Link>

      {/* Login Form */}
      <form className="admin-login-form" onSubmit={handleAdminLogin}>
        <h2>Admin Login</h2>
        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login as Admin</button>
      </form>
    </div>
  );
};

export default AdminLogin;
