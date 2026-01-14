import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllUserBills, generateTotalBill, getAllTotalBills } from '../services/api';
import '../styles/FinalBill.css';

function FinalBill() {
  const navigate = useNavigate();
  const [unclosedUserBills, setUnclosedUserBills] = useState([]);
  const [finalBill, setFinalBill] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const billsRes = await getAllUserBills();
      const unclosed = billsRes.data.data.filter(bill => !bill.session);
      setUnclosedUserBills(unclosed);
      setLoading(false);
    } catch (err) {
      console.error('Failed to load data:', err);
      setLoading(false);
    }
  };

  const handleGenerateFinalBill = async () => {
    if (unclosedUserBills.length === 0) {
      alert('No unclosed bills to generate final bill');
      return;
    }

    try {
      const userBillIds = unclosedUserBills.map(bill => bill._id);
      const response = await generateTotalBill({ userBillIds });
      setFinalBill(response.data.data);
      alert('Final bill generated successfully!');
    } catch (err) {
      alert('Failed to generate final bill');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="final-bill-page">
      <div className="header">
        <h1>Final Bill</h1>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Users
        </button>
      </div>

      <div className="container">
        <div className="unclosed-bills-summary">
          <h2>Unclosed Bills Summary</h2>
          {unclosedUserBills.length > 0 ? (
            <>
              <div className="bills-grid">
                {unclosedUserBills.map(bill => (
                  <div key={bill._id} className="bill-summary-card">
                    <h3>{bill.user.name}</h3>
                    <p className="amount">₹{bill.totalAmount}</p>
                    <p className="items-count">{bill.items.length} items</p>
                    <div className="items-details">
                      {bill.items.map((item, idx) => (
                        <div key={idx} className="item-detail">
                          <span>{item.productName} x {item.quantity}</span>
                          <span>₹{item.totalPrice}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {!finalBill && (
                <button
                  className="btn btn-success generate-btn"
                  onClick={handleGenerateFinalBill}
                >
                  Generate Final Bill
                </button>
              )}
            </>
          ) : (
            <p className="no-bills">No unclosed bills available</p>
          )}
        </div>

        {finalBill && (
          <div className="final-bill-result">
            <h2>Generated Final Bill</h2>
            <div className="total-amount">
              <h3>Total Amount Payable: ₹{finalBill.totalAmount}</h3>
            </div>
            <div className="breakdown-section">
              <h3>User Contributions</h3>
              <div className="breakdown-list">
                {finalBill.breakdown.map((item, idx) => (
                  <div key={idx} className="breakdown-item">
                    <span className="user-name">{item.userName}</span>
                    <span className="user-amount">₹{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bill-status">
              <p>Status: {finalBill.status}</p>
              <p>Created: {new Date(finalBill.createdAt).toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FinalBill;