import React, { useState } from 'react';
import { addInventory } from '../services/api';

function InventoryPage() {
  const [productCode, setProductCode] = useState('');
  const [inventoryData, setInventoryData] = useState({
    quantity: '',
    location: '',
    lastRestockedDate: '',
  });
  const [errorMessage, setErrorMessage] = useState('');  // State for error messages

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInventoryData({
      ...inventoryData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');  // Clear any previous error messages
  
    addInventory({ productCode, ...inventoryData })
      .then((response) => {
        alert("Inventory added successfully!");
        setInventoryData({ quantity: '', location: '', lastRestockedDate: '' });
      })
      .catch((error) => {
        if (error.response && error.response.status === 400) {
          // Show the custom error message from the backend
          setErrorMessage(error.response.data);
        } else {
          // Generic error message for other errors
          setErrorMessage("An unexpected error occurred. Please try again.");
        }
      });
  };
  

  return (
    <div>
      <h1>Inventory Management</h1>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Product Code:</label>
          <input type="text" name="productCode" value={productCode} onChange={(e) => setProductCode(e.target.value)} required />
        </div>
        <div>
          <label>Quantity:</label>
          <input type="number" name="quantity" value={inventoryData.quantity} onChange={handleChange} required />
        </div>
        <div>
          <label>Location:</label>
          <input type="text" name="location" value={inventoryData.location} onChange={handleChange} required />
        </div>
        <div>
          <label>Last Restocked Date:</label>
          <input type="date" name="lastRestockedDate" value={inventoryData.lastRestockedDate} onChange={handleChange} />
        </div>
        <button type="submit">Add Inventory</button>
      </form>
    </div>
  );
}

export default InventoryPage;
