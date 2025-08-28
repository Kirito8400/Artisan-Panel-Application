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
import { StorefrontApp } from './components/storefront/StorefrontApp';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <AuthProvider>
        <Router>
          <Routes>
            {/* Storefront - Public route */}
            <Route path="/" element={<StorefrontApp />} />
            
            {/* Authentication routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Artisan Dashboard routes */}
            <Route path="/artesian" element={<Navigate to="/artesian/dashboard" replace />} />
            <Route path="/artesian/dashboard" element={<DashboardPage />} />
            <Route path="/artesian/application" element={<ArtisanApplicationPage />} />
            <Route path="/artesian/upload-product" element={<UploadProductPage />} />
            <Route path="/artesian/preview-publish" element={<PreviewPublishPage />} />
            <Route path="/artesian/my-products" element={<MyProductsPage />} />
            
            {/* Admin Panel routes */}
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* Legacy redirects for backward compatibility */}
            <Route path="/dashboard" element={<Navigate to="/artesian/dashboard" replace />} />
            <Route path="/artisan-application" element={<Navigate to="/artesian/application" replace />} />
            <Route path="/upload-product" element={<Navigate to="/artesian/upload-product" replace />} />
            <Route path="/preview-publish" element={<Navigate to="/artesian/preview-publish" replace />} />
            <Route path="/my-products" element={<Navigate to="/artesian/my-products" replace />} />

            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </div>
  );
}

export default App;