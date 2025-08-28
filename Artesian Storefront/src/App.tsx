import React, { useState, useEffect } from 'react';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedCategories } from './components/FeaturedCategories';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetail } from './components/ProductDetail';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { Product } from './types/product';
import { products as fallbackProducts } from './data/products';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'product'>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/storefront/featured-products');
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      const data = await response.json();
      // Convert relative or blob image paths to full URLs and map imageUrl to image
      const productsWithFullImageUrls = (data.products || []).map(product => ({
        ...product,
        image: product.imageUrl && product.imageUrl.startsWith('http') && !product.imageUrl.startsWith('blob:') 
          ? product.imageUrl 
          : product.imageUrl && product.imageUrl.startsWith('/uploads/')
          ? `http://localhost:5000${product.imageUrl}`
          : product.imageUrl || '', // Keep blob URLs as fallback for now
        inStock: true, // Default to in stock
        featured: false // Default to not featured
      }));
      setProducts(productsWithFullImageUrls);
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products');
      // Fallback to default products if API fails
      setProducts(fallbackProducts);
    } finally {
      setLoading(false);
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product');
    // Scroll to top when navigating to product detail
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setSelectedProduct(null);
    setCurrentView('home');
    // Scroll to top when navigating back to home
    window.scrollTo(0, 0);
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-background">
          <Header />
          
          {currentView === 'home' ? (
            <main>
              <HeroSection />
              <FeaturedCategories />
              {loading ? (
                <section className="py-16 bg-background">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Our Collection
                      </h2>
                      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Explore our carefully curated selection of handcrafted products, each piece unique and made with love.
                      </p>
                    </div>
                    <div className="text-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                      <p className="mt-4 text-muted-foreground">Loading products...</p>
                    </div>
                  </div>
                </section>
              ) : error && products.length === 0 ? (
                <section className="py-16 bg-background">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Our Collection
                      </h2>
                      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Explore our carefully curated selection of handcrafted products, each piece unique and made with love.
                      </p>
                    </div>
                    <div className="text-center py-12">
                      <p className="text-muted-foreground mb-4">{error}</p>
                      <button 
                        onClick={fetchProducts}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                      >
                        Try Again
                      </button>
                    </div>
                  </div>
                </section>
              ) : (
                <ProductGrid products={products} onProductClick={handleProductClick} />
              )}
              <Newsletter />
            </main>
          ) : currentView === 'product' && selectedProduct ? (
            <ProductDetail product={selectedProduct} onBack={handleBackToHome} />
          ) : null}
          
          <Footer />
          <Toaster />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}