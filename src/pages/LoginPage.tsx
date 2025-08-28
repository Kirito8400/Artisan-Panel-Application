import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginScreen } from '../components/LoginScreen';
import { useAuth } from '../contexts/AuthContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (formData: { email: string; password: string }) => {
    try {
      await login(formData);
      navigate('/artesian/dashboard');
    } catch (error) {
      // Error handling is done in the LoginScreen component
      throw error;
    }
  };

  const handleNavigateToSignup = () => {
    navigate('/signup');
  };

  return (
    <LoginScreen 
      onLogin={handleLogin}
      onNavigateToSignup={handleNavigateToSignup}
    />
  );
};