import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SignupScreen } from '../components/SignupScreen';
import { useAuth } from '../contexts/AuthContext';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleSignup = async (formData: { username: string; email: string; password: string; confirmPassword: string; isNewArtisan: boolean }) => {
    try {
      const result = await signup(formData);
      
      if (result.requiresArtisanApplication) {
        navigate('/artesian/application');
      } else {
        navigate('/artesian/dashboard');
      }
    } catch (error) {
      // Error handling is done in the SignupScreen component
      throw error;
    }
  };

  const handleNavigateToLogin = () => {
    navigate('/login');
  };

  return (
    <SignupScreen 
      onSignup={handleSignup}
      onNavigateToLogin={handleNavigateToLogin}
    />
  );
};