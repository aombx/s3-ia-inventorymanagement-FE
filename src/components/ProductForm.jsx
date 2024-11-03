import React, { useState } from 'react';

function ProductForm({ onCreate }) {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    price: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(formData);  
    setFormData({ code: '', name: '', price: '' });  
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Code:</label>
        <input type="text" name="code" value={formData.code} onChange={handleChange} required />
      </div>
      <div>
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
      </div>
      <div>
        <label>Price:</label>
        <input type="number" name="price" value={formData.price} onChange={handleChange} required />
      </div>
      <button type="submit">Create Product</button>
    </form>
  );
}

export default ProductForm;
