import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import cleanserImg from '../assets/imgg6.jpeg';
import moisturizerImg from '../assets/imgg4.jpeg';
import serumImg from '../assets/imgg8.jpeg';
import sunscreenImg from '../assets/imgg10.jpeg';
import maskImg from '../assets/imgg11.jpeg';
import eyemaskImg from '../assets/imgg12.jpeg';
import eyecream from '../assets/imgg13.jpeg';
import './Home.css';

const Home = () => {
  const [showUserOptions, setShowUserOptions] = useState(false);
  const navigate = useNavigate();

  const handleUserClick = () => setShowUserOptions(!showUserOptions);
  const handleSignup = () => navigate('/signup');
  const handleLogin = () => navigate('/login');
  const handleAdminClick = () => navigate('/admin-login');

  const categories = [
    { name: 'Cleansers', description: 'Gently remove dirt and oil', image: cleanserImg },
    { name: 'Moisturizers', description: 'Hydrate and protect your skin', image: moisturizerImg },
    { name: 'Serums', description: 'Targeted treatment for glowing skin', image: serumImg },
    { name: 'Sunscreens', description: 'Shield your skin from UV rays', image: sunscreenImg },
    { name: 'Masks', description: 'Pamper your skin with care', image: maskImg },
    { name: 'eyeMasks', description: 'Pamper your skin with care', image: eyemaskImg },
    { name: 'eyecream', description: 'Pamper your skin with care', image: eyecream }
  ];

  return (
    <div className="home-container">
      <h2 className="home-title">Welcome to Skincare Store</h2>
      <p className="home-subtitle">Your one-stop solution for skincare essentials</p>

      <div className="home-buttons">
        {!showUserOptions ? (
          <>
            <button onClick={handleUserClick}>User</button>
            <button onClick={handleAdminClick}>Admin</button>
          </>
        ) : (
          <>
            <button onClick={handleSignup}>Signup</button>
            <button onClick={handleLogin}>Login</button>
          </>
        )}
      </div>

      <h3 className="featured-title">Skincare Categories</h3>
      <div className="featured-products-grid">
        {categories.map((cat, index) => (
          <div className="product-card" key={index}>
            <img
              src={cat.image}
              alt={cat.name}
              className="product-image"
              loading="lazy"
            />
            <h4>{cat.name}</h4>
            <p>{cat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
