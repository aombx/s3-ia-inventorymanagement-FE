import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';

function ProductPage() {
  const [products, setProducts] = useState([]);

  // Fetch products and their inventory when the component loads
  useEffect(() => {
    api.get('/products')
      .then(async (response) => {
        const productsData = response.data;

        // Fetch inventory for each product and add it to the product data
        const productsWithInventory = await Promise.all(
          productsData.map(async (product) => {
            try {
              const inventoryResponse = await api.get(`/inventory/${product.code}`);
              product.units = inventoryResponse.data.length > 0 ? inventoryResponse.data[0].quantity : 0;
            } catch (error) {
              product.units = 0; // Default to 0 if there's no inventory or error fetching it
            }
            return product;
          })
        );

        setProducts(productsWithInventory);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  // Handle creating a new product
  const handleCreateProduct = (formData) => {
    api.post('/products', formData)
      .then((response) => {
        setProducts([...products, { ...response.data, units: 0 }]);
      })
      .catch((error) => {
        console.error("Error creating product:", error);
      });
  };

  // Handle deleting a product
  const handleDeleteProduct = (code) => {
    api.delete(`/products/${code}`)
      .then(() => {
        setProducts(products.filter((product) => product.code !== code));
      })
      .catch((error) => {
        console.error("Error deleting product:", error);
      });
  };

  return (
    <div>
      <h1>Product Management</h1>

      <ProductForm onCreate={handleCreateProduct} />

      <h2>Product List</h2>
      <ProductList products={products} onDelete={handleDeleteProduct} />
    </div>
  );
}

export default ProductPage;
