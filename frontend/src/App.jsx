import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UserSelection from './pages/UserSelection';
import BillingPage from './pages/BillingPage';
import FinalBill from './pages/FinalBill';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<UserSelection />} />
          <Route path="/billing/:userId" element={<BillingPage />} />
          <Route path="/final-bill" element={<FinalBill />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;