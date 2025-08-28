import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArtisanApplicationScreen } from '../components/ArtisanApplicationScreen';
import { useAuth } from '../contexts/AuthContext';

export const ArtisanApplicationPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleArtisanApplication = async (applicationData: any) => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const response = await fetch('http://localhost:5000/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(applicationData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Application submission failed');
      }
      
      // Navigate to dashboard after successful application
      navigate('/artesian/dashboard');
    } catch (error) {
      console.error('Artisan application failed:', error);
      throw error;
    }
  };

  // Redirect to login if not authenticated
  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <ArtisanApplicationScreen 
      onSubmit={handleArtisanApplication}
    />
  );
};