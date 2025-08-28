import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Check, X, Eye, Clock, User, DollarSign, Tag, Settings, Package } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { StorefrontConfig } from './StorefrontConfig';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
  materials?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'PUBLISHED';
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING');

  useEffect(() => {
    fetchProducts();
  }, [filter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const statusFilter = filter === 'ALL' ? '' : `&status=${filter}`;
      const response = await fetch(`http://localhost:5000/api/products?limit=50${statusFilter}`);

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      alert('Failed to fetch products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateProductStatus = async (productId: string, status: 'APPROVED' | 'REJECTED') => {
    try {
      const response = await fetch(`http://localhost:5000/api/products/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status,
          isPublished: status === 'APPROVED'
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to ${status.toLowerCase()} product`);
      }

      // Refresh the products list
      fetchProducts();

      alert(`Product ${status.toLowerCase()} successfully!`);
    } catch (error) {
      console.error(`Error ${status.toLowerCase()} product:`, error);
      alert(`Failed to ${status.toLowerCase()} product. Please try again.`);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      PENDING: { variant: 'secondary' as const, color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      APPROVED: { variant: 'default' as const, color: 'bg-green-100 text-green-800', icon: Check },
      REJECTED: { variant: 'destructive' as const, color: 'bg-red-100 text-red-800', icon: X },
      PUBLISHED: { variant: 'default' as const, color: 'bg-blue-100 text-blue-800', icon: Eye }
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className={config.color}>
        <Icon className="w-3 h-3 mr-1" />
        {status}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage products and configure storefront</p>
          </div>
        </div>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList>
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Product Management
            </TabsTrigger>
            <TabsTrigger value="storefront" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Storefront Config
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            {/* Filter Buttons */}
            <div className="flex gap-2">
              {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((status) => (
                <Button
                  key={status}
                  variant={filter === status ? 'default' : 'outline'}
                  onClick={() => setFilter(status as any)}
                  size="sm"
                >
                  {status}
                </Button>
              ))}
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm font-medium">Pending Review</span>
                  </div>
                  <p className="text-2xl font-bold mt-2">
                    {products.filter(p => p.status === 'PENDING').length}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">Approved</span>
                  </div>
                  <p className="text-2xl font-bold mt-2">
                    {products.filter(p => p.status === 'APPROVED').length}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-medium">Rejected</span>
                  </div>
                  <p className="text-2xl font-bold mt-2">
                    {products.filter(p => p.status === 'REJECTED').length}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium">Published</span>
                  </div>
                  <p className="text-2xl font-bold mt-2">
                    {products.filter(p => p.status === 'PUBLISHED').length}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Products List */}
            <div className="space-y-4">
              {products.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-muted-foreground">No products found for the selected filter.</p>
                  </CardContent>
                </Card>
              ) : (
                products.map((product) => (
                  <Card key={product.id}>
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Product Image */}
                        <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                              <ImageWithFallback
                                src=""
                                alt="Product placeholder"
                                className="w-16 h-16 opacity-50"
                              />
                            </div>
                          )}
                        </div>

                        {/* Product Details */}
                        <div className="lg:col-span-2 space-y-3">
                          <div className="flex items-start justify-between">
                            <h3 className="text-xl font-semibold">{product.name}</h3>
                            {getStatusBadge(product.status)}
                          </div>

                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {product.user.name}
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              ${product.price}
                            </div>
                            <div className="flex items-center gap-1">
                              <Tag className="w-4 h-4" />
                              {product.category}
                            </div>
                          </div>

                          <p className="text-sm text-muted-foreground line-clamp-3">
                            {product.description}
                          </p>

                          {product.materials && (
                            <div>
                              <span className="text-sm font-medium">Materials: </span>
                              <span className="text-sm text-muted-foreground">{product.materials}</span>
                            </div>
                          )}

                          <div className="text-xs text-muted-foreground">
                            Submitted: {new Date(product.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-2">
                          {product.status === 'PENDING' && (
                            <>
                              <Button
                                onClick={() => updateProductStatus(product.id, 'APPROVED')}
                                className="w-full"
                                size="sm"
                              >
                                <Check className="w-4 h-4 mr-2" />
                                Approve
                              </Button>
                              <Button
                                onClick={() => updateProductStatus(product.id, 'REJECTED')}
                                variant="destructive"
                                className="w-full"
                                size="sm"
                              >
                                <X className="w-4 h-4 mr-2" />
                                Reject
                              </Button>
                            </>
                          )}

                          {product.status === 'APPROVED' && (
                            <Button
                              onClick={() => updateProductStatus(product.id, 'REJECTED')}
                              variant="outline"
                              className="w-full"
                              size="sm"
                            >
                              <X className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                          )}

                          {product.status === 'REJECTED' && (
                            <Button
                              onClick={() => updateProductStatus(product.id, 'APPROVED')}
                              variant="outline"
                              className="w-full"
                              size="sm"
                            >
                              <Check className="w-4 h-4 mr-2" />
                              Approve
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="storefront">
            <StorefrontConfig />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}