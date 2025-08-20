import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Products.css';
import { useCart } from '../context/CartContext';

import m1 from '../assets/m1.jpeg';
import vcs1 from '../assets/vcs1.jpeg';
import m2 from '../assets/m2.jpeg';
import t1 from '../assets/t1.jpeg';
import ss1 from '../assets/ss1.jpeg';
import fm1 from '../assets/fm1.jpeg';
import m3 from '../assets/m3.jpeg';
import em1 from '../assets/em1.jpeg';
import hs1 from '../assets/hs2.jpeg';
import em2 from '../assets/em2.jpeg';

const Products = () => {
  const [adminProducts, setAdminProducts] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const predefinedProducts = useMemo(() => [
    { _id: 'pre1', name: 'Hydrating Cream', price: 299, description: 'For soft, glowing skin', image: m1 },
    { _id: 'pre2', name: 'Vitamin C Serum', price: 499, description: 'Brightens and smoothens skin', image: vcs1 },
    { _id: 'pre3', name: 'Aloe Lotion', price: 199, description: 'Soothes and hydrates skin', image: m2 },
    { _id: 'pre4', name: 'Rose Water Toner', price: 150, description: 'Natural toner for refreshed skin', image: t1 },
    { _id: 'pre5', name: 'Sunscreen SPF 50', price: 350, description: 'Protects from UV rays', image: ss1 },
    { _id: 'pre6', name: 'Charcoal Face Mask', price: 220, description: 'Deep cleansing and detox', image: fm1 },
    { _id: 'pre7', name: 'Moisturizing Gel', price: 270, description: 'Lightweight hydration for oily skin', image: m3 },
    { _id: 'pre8', name: 'Night Repair Cream', price: 499, description: 'Repairs skin overnight', image: em1 },
    { _id: 'pre9', name: 'Green Tea Cleanser', price: 180, description: 'Gentle foaming face wash', image: hs1 },
    { _id: 'pre10', name: 'Under Eye Serum', price: 299, description: 'Reduces dark circles and puffiness', image: em2 }
  ], []);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then((res) => {
        const processed = res.data.map((product) => {
          let imagePath = product.image || '';
          const filename = imagePath.split('\\').pop().split('/').pop();

          // Decide image source
          if (imagePath.startsWith('/uploads')) {
            imagePath = `http://localhost:5000${imagePath}`;
          } else if (!imagePath.startsWith('http') && !imagePath.startsWith('/images')) {
            imagePath = `/images/${filename}`;
          }

          return { ...product, image: imagePath };
        });
        setAdminProducts(processed);
      })
      .catch((err) => {
        console.error('Product fetch error:', err);
        setAdminProducts([]);
      });
  }, []);

  const allProducts = useMemo(() => [...predefinedProducts, ...adminProducts], [predefinedProducts, adminProducts]);

  const filteredProducts = allProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const username = localStorage.getItem('username') || 'User';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/');
  };

  return (
    <div className="products-container">
      <nav className="navbar">
        <div className="logo">Skincare Store</div>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="nav-buttons">
          <span>Hello, {username}</span>
          <button onClick={() => navigate('/')}>Home</button>
          <button onClick={() => navigate('/cart')}>Cart</button>
          <button onClick={() => navigate('/orders')}>Orders</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product._id}>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
                loading="lazy"
                onLoad={(e) => e.target.classList.add('loaded')}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/fallback.png';
                }}
              />
              <h4>{product.name}</h4>
              <p>₹{product.price}</p>
              <p>{product.description}</p>
              <div className="product-actions">
                <button className="add-to-cart" onClick={() => addToCart(product)}>Add to Cart</button>
                <button className="buy-now" onClick={() => navigate(`/buy/${product._id}`)}>Buy Now</button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Products;
