import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PreviewPublish } from '../components/PreviewPublish';
import { useAuth } from '../contexts/AuthContext';
import { Product } from './UploadProductPage';

export const PreviewPublishPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  
  // Get product data from navigation state or localStorage
  const currentProduct = location.state?.product || JSON.parse(localStorage.getItem('currentProduct') || 'null');

  const handlePublish = async (product: Product) => {
    try {
      // Map frontend product data to backend API format
      const productData = {
        name: product.title,
        description: product.description,
        price: parseFloat(product.price),
        category: product.category,
        userId: user?.id,
        imageUrl: product.image || product.video || null,
        materials: product.materials,
        status: 'PENDING'
      };

      const response = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error(`Failed to save product: ${response.statusText}`);
      }

      const savedProduct = await response.json();
      console.log('Product saved successfully:', savedProduct);
      
      // Update local state
      const updatedProduct = { ...product, status: 'pending' };
      setProducts(prev => [...prev, updatedProduct]);
      
      // Clear current product from localStorage
      localStorage.removeItem('currentProduct');
      
      // Navigate to my products
      navigate('/artesian/my-products');
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product. Please try again.');
    }
  };

  const handleBackToUpload = () => {
    // Save current product data to localStorage for persistence
    if (currentProduct) {
      localStorage.setItem('currentProduct', JSON.stringify(currentProduct));
    }
    navigate('/artesian/upload-product');
  };

  // Redirect to login if not authenticated
  if (!user) {
    navigate('/login');
    return null;
  }

  // Redirect to upload if no product data
  if (!currentProduct) {
    navigate('/artesian/upload-product');
    return null;
  }

  return (
    <PreviewPublish 
      product={currentProduct}
      onPublish={handlePublish}
      onBack={handleBackToUpload}
    />
  );
};