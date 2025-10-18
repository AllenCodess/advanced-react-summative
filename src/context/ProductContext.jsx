import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await axios.get('http://localhost:3000/products');
        setProducts(res.data);
        setError(null);
      } catch (error) {
        console.error('Failed to fetch products', error);
        setError(error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const addProduct = async (product) => {
    try {
      const res = await axios.post('http://localhost:3000/products', product);
      setProducts((prev) => [...prev, res.data]);
    } catch (error) {
      console.error('Failed to add product', error);
      setError(error);
    }
  };

  const editProduct = async (id, updatedProduct) => {
    try {
      const res = await axios.patch(`http://localhost:3000/products/${id}`, updatedProduct);
      setProducts((prev) => prev.map(p => p.id === id ? res.data : p));
    } catch (error) {
      console.error('Failed to update product', error);
      setError(error);
    }
  };

  return (
    <ProductContext.Provider value={{ products, loading, error, addProduct, editProduct }}>
      {children}
    </ProductContext.Provider>
  );
}
