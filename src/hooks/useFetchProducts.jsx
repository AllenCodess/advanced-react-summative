import { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';

export default function useFetchProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useFetchProducts must be used inside a ProductProvider');
  }
  return context;
}
