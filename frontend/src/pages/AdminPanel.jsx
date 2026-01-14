import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser, createProduct, getAllUsers, getAllProducts } from '../services/api';
import '../styles/AdminPanel.css';

function AdminPanel() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  
  // User form state
  const [userName, setUserName] = useState('');
  const [userImage, setUserImage] = useState('');
  
  // Product form state
  const [productName, setProductName] = useState('');
  const [productType, setProductType] = useState('cigarette');
  const [productPrice, setProductPrice] = useState('');
  
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, productsRes] = await Promise.all([
        getAllUsers(),
        getAllProducts()
      ]);
      setUsers(usersRes.data.data);
      setProducts(productsRes.data.data);
    } catch (err) {
      console.error('Failed to load data:', err);
    }
  };

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 3000);
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    
    if (!userName.trim()) {
      showMessage('Please enter a name', 'error');
      return;
    }

    try {
      await createUser({
        name: userName,
        image: userImage || 'https://via.placeholder.com/150'
      });
      showMessage('User created successfully!', 'success');
      setUserName('');
      setUserImage('');
      fetchData();
    } catch (err) {
      showMessage(err.response?.data?.message || 'Failed to create user', 'error');
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    
    if (!productName.trim() || !productPrice) {
      showMessage('Please fill all product fields', 'error');
      return;
    }

    try {
      await createProduct({
        name: productName,
        type: productType,
        price: parseFloat(productPrice)
      });
      showMessage('Product created successfully!', 'success');
      setProductName('');
      setProductType('cigarette');
      setProductPrice('');
      fetchData();
    } catch (err) {
      showMessage(err.response?.data?.message || 'Failed to create product', 'error');
    }
  };

  return (
    <div className="admin-panel">
      <div className="header">
        <h1>Admin Panel</h1>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>

      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      <div className="container">
        <div className="admin-grid">
          {/* Create User Section */}
          <div className="admin-card">
            <h2>Create User</h2>
            <form onSubmit={handleCreateUser}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter user name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="text"
                  value={userImage}
                  onChange={(e) => setUserImage(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
                <small>Leave empty for default placeholder</small>
              </div>
              <button type="submit" className="btn btn-success">
                Create User
              </button>
            </form>

            <div className="list-section">
              <h3>Existing Users ({users.length})</h3>
              <div className="items-list">
                {users.map(user => (
                  <div key={user._id} className="list-item">
                    <img src={user.image} alt={user.name} className="mini-avatar" />
                    <span>{user.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Create Product Section */}
          <div className="admin-card">
            <h2>Create Product</h2>
            <form onSubmit={handleCreateProduct}>
              <div className="form-group">
                <label>Product Name *</label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="Enter product name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Product Type *</label>
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  required
                >
                  <option value="cigarette">Cigarette</option>
                  <option value="drink">Drink</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  value={productPrice}
                  onChange={(e) => setProductPrice(e.target.value)}
                  placeholder="Enter price"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
              <button type="submit" className="btn btn-success">
                Create Product
              </button>
            </form>

            <div className="list-section">
              <h3>Existing Products ({products.length})</h3>
              <div className="items-list">
                {products.map(product => (
                  <div key={product._id} className="list-item">
                    <span className="product-name">{product.name}</span>
                    <span className="product-type">{product.type}</span>
                    <span className="product-price">₹{product.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;