import React, { useState, useEffect } from 'react';
import { Product } from '../../types/product';
import { CartProvider } from '../../contexts/CartContext';
import { ProductCard } from './ProductCard';
import { ProductDetail } from './ProductDetail';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { FeaturedCategories } from './FeaturedCategories';
import { Footer } from './Footer';

interface StorefrontAppProps {
  className?: string;
}

export function StorefrontApp({ className }: StorefrontAppProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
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
      
      // Map the API response to match our Product interface
      const mappedProducts: Product[] = (data.products || []).map((item: any) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.imageUrl?.startsWith('/uploads/') 
          ? `http://localhost:5000${item.imageUrl}`
          : item.imageUrl || '',
        category: item.category,
        inStock: item.inStock ?? true,
        featured: item.featured ?? false
      }));
      
      setProducts(mappedProducts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (selectedProduct) {
    return (
      <CartProvider>
        <div className={className}>
          <Header onBackToHome={() => setSelectedProduct(null)} />
          <ProductDetail 
            product={selectedProduct} 
            onBack={() => setSelectedProduct(null)} 
          />
          <Footer />
        </div>
      </CartProvider>
    );
  }

  return (
    <CartProvider>
      <div className={className}>
        <Header />
        <HeroSection />
        <FeaturedCategories />
        
        {/* Our Collection Section */}
        <section className="py-16 px-4 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Collection</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover unique, handcrafted pieces made by talented artisans from around the world.
            </p>
          </div>
          
          {loading && (
            <div className="text-center py-8">
              <p className="text-gray-600">Loading products...</p>
            </div>
          )}
          
          {error && (
            <div className="text-center py-8">
              <p className="text-red-600">Error: {error}</p>
            </div>
          )}
          
          {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => setSelectedProduct(product)}
                />
              ))}
            </div>
          )}
          
          {!loading && !error && products.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-600">No products available at the moment.</p>
            </div>
          )}
        </section>
        
        <Footer />
      </div>
    </CartProvider>
  );
}