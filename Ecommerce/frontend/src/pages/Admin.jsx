/*import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import './Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [productData, setProductData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    image: null,
  });
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchUsers();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const handleRemoveUser = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers((prev) => prev.filter((user) => user._id !== userId));
    } catch (err) {
      console.error('Error removing user:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProductData((prevData) => ({ ...prevData, image: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', productData.name);
    formData.append('price', productData.price);
    formData.append('description', productData.description);
    formData.append('category', productData.category);
    if (productData.image) {
      formData.append('image', productData.image);
    }

    try {
      const token = localStorage.getItem('token');
      const headers = {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`,
      };

      if (editingId) {
        const response = await axios.put(
          `http://localhost:5000/api/products/${editingId}`,
          formData,
          { headers }
        );
        if (response.status === 200) {
          alert('Product updated successfully');
        } else {
          alert('Failed to update product');
        }
        setEditingId(null);
      } else {
        const response = await axios.post('http://localhost:5000/api/products', formData, { headers });
        if (response.status === 201) {
          alert('Product added successfully');
        }
      }

      setProductData({ name: '', price: '', description: '', category: '', image: null });
      fetchProducts();
    } catch (err) {
      console.error('Error saving product:', err.response?.data || err.message);
      alert('Failed to save product.');
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setProductData({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category,
      image: null,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product:', err);
      alert('Failed to delete product.');
    }
  };

  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>
      <button onClick={() => navigate('/')} className="back-home-btn">← Back to Home</button>

      <form className="admin-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <input name="name" placeholder="Product Name" value={productData.name} onChange={handleInputChange} required />
        <input name="price" placeholder="Price" value={productData.price} onChange={handleInputChange} required />
        <input name="description" placeholder="Description" value={productData.description} onChange={handleInputChange} required />
        <input name="category" placeholder="Category" value={productData.category} onChange={handleInputChange} required />
        <input type="file" onChange={handleFileChange} accept="image/*" />
        <button type="submit">{editingId ? 'Update Product' : 'Add Product'}</button>
      </form>

      <h3>All Products</h3>
      <div className="admin-products-grid">
        {products.map((product) => (
          <div key={product._id} className="admin-product-card">
            <img
              src={product.image?.startsWith('http') ? product.image : `http://localhost:5000/${product.image}`}
              alt={product.name}
              className="product-image"
              onError={(e) => (e.target.src = '/images/fallback.png')}
            />
            <h4>{product.name}</h4>
            <p>₹{product.price}</p>
            <p>{product.description}</p>
            <div className="action-buttons">
              <button type="button" onClick={() => handleEdit(product)}>Edit</button>
              <button type="button" onClick={() => handleDelete(product._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <h3>Registered Users</h3>
      <ul className="registered-users">
        {users.map((user) => (
          <li key={user._id}>
            {user.username} - {user.email}
            <button onClick={() => handleRemoveUser(user._id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Admin;
*/
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';
import Header from '../components/Header';

const Admin = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>

      <div className="admin-navigation">
        <button onClick={() => navigate('/admin-products')}>➕ Add Products</button>
        <button onClick={() => navigate('/signup-users-data')}>👥 Track Users</button>
        <button onClick={() => navigate('/')}>🏠 Back to Home</button>
      </div>
    </div>
  );
};

export default Admin;