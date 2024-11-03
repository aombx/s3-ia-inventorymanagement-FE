import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import ProductPage from './pages/ProductPage.jsx';
import OrderPage from './pages/OrderPage';
import UserPage from './pages/UserPage';
import InventoryPage from './pages/InventoryPage';


function App() {
  return (
    <Router>
      <div>
        {/* Navigation Bar */}
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/orders">Orders</Link></li>
            <li><Link to="/users">Users</Link></li>
            <li><Link to="/inventory">Inventory</Link></li>
          </ul>
        </nav>

        {/* Define Routes */}
        <Routes>
          <Route path="/products" element={<ProductPage />} />
          <Route path="/orders" element={<OrderPage />} />
          <Route path="/users" element={<UserPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/" element={<h1>Welcome to the Inventory Management System</h1>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
