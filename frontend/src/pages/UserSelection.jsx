import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllUsers } from '../services/api';
import '../styles/UserSelection.css';

function UserSelection() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await getAllUsers();
      setUsers(response.data.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load users');
      setLoading(false);
    }
  };

  const handleUserClick = (userId) => {
    navigate(`/billing/${userId}`);
  };

  const handleFinalBill = () => {
    navigate('/final-bill');
  };

  const handleAdminPanel = () => {
    navigate('/admin');
  };

  if (loading) return <div className="loading">Loading users...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="user-selection">
      <div className="header">
        <h1>24calc - Cafe Bill Splitter</h1>
        <p>Select your profile to start billing</p>
      </div>

      <div className="container">
        <div className="final-bill-section">
          <button className="btn btn-success" onClick={handleFinalBill}>
            Generate Final Bill
          </button>
        </div>

        <div className="user-cards-container">
          {users.map((user) => (
            <div
              key={user._id}
              className="user-card"
              onClick={() => handleUserClick(user._id)}
            >
              <img
                src={user.image}
                alt={user.name}
                className="user-image"
              />
              <h3 className="user-name">{user.name}</h3>
            </div>
          ))}
        </div>

        {users.length === 0 && (
          <div className="no-users">
            <p>No users found. Please create users first.</p>
          </div>
        )}

        <div className="admin-section">
          <button className="btn btn-warning" onClick={handleAdminPanel}>
            Admin Panel
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserSelection;