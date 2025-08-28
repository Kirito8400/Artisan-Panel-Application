import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import {
  LoginPage,
  SignupPage,
  ArtisanApplicationPage,
  DashboardPage,
  UploadProductPage,
  PreviewPublishPage,
  MyProductsPage,
  AdminDashboardPage
} from './pages';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Protected routes */}
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/artisan-application" element={<ArtisanApplicationPage />} />
            <Route path="/upload-product" element={<UploadProductPage />} />
            <Route path="/preview-publish" element={<PreviewPublishPage />} />
            <Route path="/my-products" element={<MyProductsPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </div>
  );
}

export default App;