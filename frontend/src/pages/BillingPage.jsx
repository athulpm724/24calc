import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAllProducts, getAllUserBills, createUserBill, updateUserBill, deleteUserBill, getAllUsers } from '../services/api';
import '../styles/BillingPage.css';

function BillingPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [unclosedBills, setUnclosedBills] = useState([]);
  const [currentBill, setCurrentBill] = useState(null);
  const [billItems, setBillItems] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [userId]);

  const fetchData = async () => {
    try {
      const [usersRes, productsRes, billsRes] = await Promise.all([
        getAllUsers(),
        getAllProducts(),
        getAllUserBills()
      ]);

      const currentUser = usersRes.data.data.find(u => u._id === userId);
      setUser(currentUser);
      setProducts(productsRes.data.data);
      
      const userBills = billsRes.data.data.filter(
        bill => bill.user._id === userId && !bill.session
      );
      setUnclosedBills(userBills);
      setLoading(false);
    } catch (err) {
      console.error('Failed to load data:', err);
      setLoading(false);
    }
  };

  const startNewBill = () => {
    setCurrentBill({});
    setBillItems([]);
  };

  const removeBill = async (billId) => {
    try {
      await deleteUserBill(billId);
      fetchData();
    } catch (err) {
      alert('Failed to delete bill');
    }
  };

  const openProductModal = (section) => {
    setSelectedSection(section);
    setShowProductModal(true);
  };

  const selectProduct = (product) => {
    setSelectedProduct(product);
  };

  const addItemToBill = () => {
    if (!selectedProduct || quantity < 1) return;

    const newItem = {
      productName: selectedProduct.name,
      productType: selectedProduct.type,
      price: selectedProduct.price,
      quantity: parseInt(quantity),
      totalPrice: selectedProduct.price * parseInt(quantity)
    };

    setBillItems([...billItems, newItem]);
    setShowProductModal(false);
    setSelectedProduct(null);
    setQuantity(1);
  };

  const updateItemQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedItems = [...billItems];
    updatedItems[index].quantity = parseInt(newQuantity);
    updatedItems[index].totalPrice = updatedItems[index].price * parseInt(newQuantity);
    setBillItems(updatedItems);
  };

  const removeItem = (index) => {
    setBillItems(billItems.filter((_, i) => i !== index));
  };

  const getTotalAmount = () => {
    return billItems.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const sendBill = async () => {
    if (billItems.length === 0) {
      alert('Please add items to the bill');
      return;
    }

    try {
      await createUserBill({
        userId: userId,
        items: billItems
      });
      alert('Bill saved successfully!');
      setCurrentBill(null);
      setBillItems([]);
      fetchData();
    } catch (err) {
      alert('Failed to save bill');
    }
  };

  const getProductsByType = (type) => {
    return products.filter(p => p.type.toLowerCase() === type.toLowerCase());
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="billing-page">
      <div className="header">
        <h1>{user?.name}'s Billing</h1>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Users
        </button>
      </div>

      <div className="container">
        {/* Unclosed Bills Section */}
        {!currentBill && (
          <div className="unclosed-bills-section">
            <h2>Your Unclosed Bills</h2>
            {unclosedBills.length > 0 ? (
              <div className="bills-list">
                {unclosedBills.map(bill => (
                  <div key={bill._id} className="bill-card">
                    <div className="bill-info">
                      <p>Total: ₹{bill.totalAmount}</p>
                      <p>Items: {bill.items.length}</p>
                      <p>Date: {new Date(bill.createdAt).toLocaleDateString()}</p>
                    </div>
                    <button
                      className="btn btn-danger"
                      onClick={() => removeBill(bill._id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p>No unclosed bills</p>
            )}
            <button className="btn btn-success" onClick={startNewBill}>
              Start New Bill
            </button>
          </div>
        )}

        {/* Current Bill Sections */}
        {currentBill && (
          <div className="current-bill-section">
            <h2>Create New Bill</h2>

            {/* Cigarettes Section */}
            <div className="section">
              <div className="section-header">
                <h3>🚬 Cigarettes</h3>
                <button
                  className="btn btn-primary"
                  onClick={() => openProductModal('cigarette')}
                >
                  Add Item
                </button>
              </div>
              <div className="items-table">
                {billItems.filter(item => item.productType.toLowerCase() === 'cigarette').map((item, idx) => {
                  const actualIndex = billItems.findIndex(i => i === item);
                  return (
                    <div key={actualIndex} className="item-row">
                      <span>{item.productName}</span>
                      <span>₹{item.price}</span>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateItemQuantity(actualIndex, e.target.value)}
                        min="1"
                      />
                      <span>₹{item.totalPrice}</span>
                      <button className="btn btn-danger" onClick={() => removeItem(actualIndex)}>
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Drinks Section */}
            <div className="section">
              <div className="section-header">
                <h3>🥤 Drinks</h3>
                <button
                  className="btn btn-primary"
                  onClick={() => openProductModal('drink')}
                >
                  Add Item
                </button>
              </div>
              <div className="items-table">
                {billItems.filter(item => item.productType.toLowerCase() === 'drink').map((item, idx) => {
                  const actualIndex = billItems.findIndex(i => i === item);
                  return (
                    <div key={actualIndex} className="item-row">
                      <span>{item.productName}</span>
                      <span>₹{item.price}</span>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateItemQuantity(actualIndex, e.target.value)}
                        min="1"
                      />
                      <span>₹{item.totalPrice}</span>
                      <button className="btn btn-danger" onClick={() => removeItem(actualIndex)}>
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Other Section */}
            <div className="section">
              <div className="section-header">
                <h3>🍽️ Other</h3>
                <button
                  className="btn btn-primary"
                  onClick={() => openProductModal('other')}
                >
                  Add Item
                </button>
              </div>
              <div className="items-table">
                {billItems.filter(item => item.productType.toLowerCase() === 'other').map((item, idx) => {
                  const actualIndex = billItems.findIndex(i => i === item);
                  return (
                    <div key={actualIndex} className="item-row">
                      <span>{item.productName}</span>
                      <span>₹{item.price}</span>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateItemQuantity(actualIndex, e.target.value)}
                        min="1"
                      />
                      <span>₹{item.totalPrice}</span>
                      <button className="btn btn-danger" onClick={() => removeItem(actualIndex)}>
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Total and Actions */}
            <div className="bill-total">
              <h2>Total: ₹{getTotalAmount()}</h2>
              <div className="bill-actions">
                <button className="btn btn-success" onClick={sendBill}>
                  Send Bill
                </button>
                <button className="btn btn-warning" onClick={() => setCurrentBill(null)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Product Selection Modal */}
      {showProductModal && (
        <div className="modal-overlay" onClick={() => setShowProductModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Select Product - {selectedSection}</h3>
            <div className="products-list">
              {getProductsByType(selectedSection).map(product => (
                <div
                  key={product._id}
                  className={`product-item ${selectedProduct?._id === product._id ? 'selected' : ''}`}
                  onClick={() => selectProduct(product)}
                >
                  <span>{product.name}</span>
                  <span>₹{product.price}</span>
                </div>
              ))}
            </div>
            {selectedProduct && (
              <div className="quantity-section">
                <label>Quantity:</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  min="1"
                />
                <button className="btn btn-success" onClick={addItemToBill}>
                  Add to Bill
                </button>
              </div>
            )}
            <button className="btn btn-danger" onClick={() => setShowProductModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BillingPage;