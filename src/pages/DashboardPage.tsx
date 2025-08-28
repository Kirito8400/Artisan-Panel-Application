import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Dashboard } from '../components/Dashboard';
import { useAuth } from '../contexts/AuthContext';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleNavigateToUploadProduct = () => {
    navigate('/artesian/upload-product');
  };

  const handleNavigateToMyProducts = () => {
    navigate('/artesian/my-products');
  };

  // Redirect to login if not authenticated
  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <Dashboard 
      user={user}
      onLogout={handleLogout}
      onNavigateToUploadProduct={handleNavigateToUploadProduct}
      onNavigateToMyProducts={handleNavigateToMyProducts}
    />
  );
};