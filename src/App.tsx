import React, { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { SignupScreen } from './components/SignupScreen';
import { ArtisanApplicationScreen } from './components/ArtisanApplicationScreen';
import { Dashboard } from './components/Dashboard';
import { UploadProduct } from './components/UploadProduct';
import { PreviewPublish } from './components/PreviewPublish';
import { MyProducts } from './components/MyProducts';

export type Screen = 
  | 'login' 
  | 'signup' 
  | 'artisan-application' 
  | 'dashboard' 
  | 'upload-product' 
  | 'preview-publish' 
  | 'my-products';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image?: string;
  video?: string;
  audioNote?: string;
  status: 'published' | 'pending';
  createdAt: string;
}

export interface User {
  id: string;
  phone?: string;
  email?: string;
  name: string;
  isArtisan: boolean;
  earnings: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product> | null>(null);

  // Mock login function
  const handleLogin = (method: 'phone' | 'google', data: any) => {
    // Simulate authentication
    const mockUser: User = {
      id: '1',
      phone: method === 'phone' ? data.phone : undefined,
      email: method === 'google' ? 'artisan@example.com' : undefined,
      name: method === 'google' ? 'John Artisan' : 'Phone User',
      isArtisan: true,
      earnings: 2450.50
    };
    setUser(mockUser);
    setCurrentScreen('dashboard');
  };

  // Mock signup function
  const handleSignup = (data: any) => {
    if (data.isNewArtisan) {
      setCurrentScreen('artisan-application');
    } else {
      handleLogin('phone', data);
    }
  };

  // Mock artisan application submission
  const handleArtisanApplication = (data: any) => {
    const mockUser: User = {
      id: '2',
      phone: data.phone,
      name: data.name,
      isArtisan: true,
      earnings: 0
    };
    setUser(mockUser);
    setCurrentScreen('dashboard');
  };

  // Navigate between screens
  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  // Add product
  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
    setCurrentProduct(null);
    setCurrentScreen('my-products');
  };

  // Load mock products on dashboard
  useEffect(() => {
    if (user && products.length === 0) {
      const mockProducts: Product[] = [
        {
          id: '1',
          title: 'Handwoven Cotton Scarf',
          description: 'Beautiful handwoven cotton scarf with traditional patterns',
          price: 45,
          image: 'mock-image-1.jpg',
          status: 'published',
          createdAt: '2024-01-15'
        },
        {
          id: '2',
          title: 'Ceramic Pottery Bowl',
          description: 'Handcrafted ceramic bowl perfect for serving',
          price: 32,
          image: 'mock-image-2.jpg',
          status: 'pending',
          createdAt: '2024-01-14'
        }
      ];
      setProducts(mockProducts);
    }
  }, [user]);

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'login':
        return (
          <LoginScreen 
            onLogin={handleLogin}
            onNavigateToSignup={() => setCurrentScreen('signup')}
          />
        );
      case 'signup':
        return (
          <SignupScreen 
            onSignup={handleSignup}
            onNavigateToLogin={() => setCurrentScreen('login')}
          />
        );
      case 'artisan-application':
        return (
          <ArtisanApplicationScreen 
            onSubmit={handleArtisanApplication}
            onBack={() => setCurrentScreen('signup')}
          />
        );
      case 'dashboard':
        return (
          <Dashboard 
            user={user!}
            onNavigate={navigateToScreen}
            totalProducts={products.length}
            publishedProducts={products.filter(p => p.status === 'published').length}
          />
        );
      case 'upload-product':
        return (
          <UploadProduct 
            onNext={(product) => {
              setCurrentProduct(product);
              setCurrentScreen('preview-publish');
            }}
            onBack={() => setCurrentScreen('dashboard')}
          />
        );
      case 'preview-publish':
        return (
          <PreviewPublish 
            product={currentProduct!}
            onPublish={addProduct}
            onBack={() => setCurrentScreen('upload-product')}
          />
        );
      case 'my-products':
        return (
          <MyProducts 
            products={products}
            onBack={() => setCurrentScreen('dashboard')}
            onUploadNew={() => setCurrentScreen('upload-product')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderCurrentScreen()}
    </div>
  );
}