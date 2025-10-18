import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';

export default function EditProduct() {
  const { id } = useParams();
  const { products, editProduct } = useFetchProducts();
  const navigate = useNavigate();

  const product = products.find((p) => p.id.toString() === id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    origin: '',
    price: '',
  });

  const inputRef = useRef();

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        origin: product.origin,
        price: product.price,
      });
      inputRef.current?.focus();
    }
  }, [product]);

  if (!product) return <p>Product not found.</p>;

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const updatedProduct = {
      ...formData,
      price: parseFloat(formData.price),
    };
    await editProduct(product.id, updatedProduct);
    navigate('/products');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Product</h2>
      <label>
        Name:
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          ref={inputRef}
          required
        />
      </label><br/>
      <label>
        Description:
        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />
      </label><br/>
      <label>
        Origin:
        <input
          name="origin"
          value={formData.origin}
          onChange={handleChange}
          required
        />
      </label><br/>
      <label>
        Price:
        <input
          name="price"
          type="number"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </label><br/>
      <button type="submit">Update Product</button>
    </form>
  );
}
