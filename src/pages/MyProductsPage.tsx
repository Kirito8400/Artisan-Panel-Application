import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MyProducts } from '../components/MyProducts';
import { useAuth } from '../contexts/AuthContext';

export const MyProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleBackToDashboard = () => {
    navigate('/artesian/dashboard');
  };

  const handleUploadNewProduct = () => {
    navigate('/artesian/upload-product');
  };

  // Redirect to login if not authenticated
  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <MyProducts 
      onBack={handleBackToDashboard}
      onUploadNew={handleUploadNewProduct}
    />
  );
};