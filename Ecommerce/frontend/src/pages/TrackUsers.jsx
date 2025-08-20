import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './TrackUsers.css';
import { useNavigate } from 'react-router-dom';

const TrackUsers = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error('Error fetching users:', err);
      alert('Failed to load users.');
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      console.error('Error deleting user:', err);
      alert('Failed to delete user.');
    }
  };

  const handleReport = (userId) => {
    alert(`Report submitted for user ID: ${userId}`);
  };

  return (
    <div className="track-users-container">
      <h2>Registered Users</h2>
      <button className="back-home-btn" onClick={() => navigate('/admin')}>
        ← Back to Dashboard
      </button>
      {users.length > 0 ? (
        <table className="users-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Signup Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td data-label="Username">{user.username || user.name}</td>
                <td data-label="Email">{user.email}</td>
                <td data-label="Signup Date">{new Date(user.createdAt).toLocaleDateString()}</td>
                <td data-label="Actions">
                  <div className="action-buttons">
                    <button className="delete-btn" onClick={() => handleDelete(user._id)}>Delete</button>
                    <button className="report-btn" onClick={() => handleReport(user._id)}>Report</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No registered users found.</p>
      )}
    </div>
  );
};

export default TrackUsers;
