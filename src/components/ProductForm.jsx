import React, { useState, useId } from 'react';
import { useNavigate } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';

export default function ProductForm() {
  const { addProduct } = useFetchProducts();
  const navigate = useNavigate();
  const id = useId();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    origin: '',
    price: '',
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const productToAdd = {
      id: id,  // id here is React-generated but ideally backend assigns id
      ...formData,
      price: parseFloat(formData.price),
    };
    await addProduct(productToAdd);
    navigate('/products');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Product</h2>
      <label>
        Name:
        <input name="name" value={formData.name} onChange={handleChange} required />
      </label><br/>
      <label>
        Description:
        <input name="description" value={formData.description} onChange={handleChange} required />
      </label><br/>
      <label>
        Origin:
        <input name="origin" value={formData.origin} onChange={handleChange} required />
      </label><br/>
      <label>
        Price:
        <input name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} required />
      </label><br/>
      <button type="submit">Add Product</button>
    </form>
  );
}
