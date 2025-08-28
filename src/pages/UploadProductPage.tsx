import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadProduct } from '../components/UploadProduct';
import { useAuth } from '../contexts/AuthContext';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  materials: string;
  image?: string;
  video?: string;
  file?: File;
  status: 'published' | 'pending';
  createdAt: string;
}

export const UploadProductPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentProduct, setCurrentProduct] = useState<Partial<Product> | null>(null);

  const handleProductUpload = (productData: Partial<Product>) => {
    // Add ID and timestamp to the product
    const completeProduct = {
      ...productData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending' as const
    };
    
    setCurrentProduct(completeProduct);
    
    // Store in localStorage for the preview page
    localStorage.setItem('currentProduct', JSON.stringify(completeProduct));
    
    navigate('/preview-publish', { state: { product: completeProduct } });
  };

  const handleBackToDashboard = () => {
    navigate('/artesian/dashboard');
  };

  // Redirect to login if not authenticated
  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <UploadProduct 
      onNext={handleProductUpload}
      onBack={handleBackToDashboard}
    />
  );
};