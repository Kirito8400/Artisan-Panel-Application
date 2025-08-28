import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Upload, Package, DollarSign, Lightbulb, TrendingUp, Eye } from 'lucide-react';
import type { User } from '../contexts/AuthContext';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  onNavigateToUploadProduct: () => void;
  onNavigateToMyProducts: () => void;
}

export function Dashboard({ user, onLogout, onNavigateToUploadProduct, onNavigateToMyProducts }: DashboardProps) {
  const navigate = useNavigate();
  const [productStats, setProductStats] = useState({
    total: 0,
    published: 0,
    pending: 0,
    approved: 0
  });
  const [loading, setLoading] = useState(true);

  // Fetch product statistics from API
  useEffect(() => {
    const fetchProductStats = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) return;

        const response = await fetch('http://localhost:5000/api/products', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          // Extract products array from API response
          const products = data.products || [];
          // Filter products by current user
          const userProducts = products.filter((p: any) => p.userId === user?.id);
          
          const stats = {
            total: userProducts.length,
            published: userProducts.filter((p: any) => p.status === 'APPROVED').length,
            pending: userProducts.filter((p: any) => p.status === 'PENDING').length,
            approved: userProducts.filter((p: any) => p.status === 'APPROVED').length
          };
          
          setProductStats(stats);
        }
      } catch (error) {
        console.error('Failed to fetch product stats:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchProductStats();
    }
  }, [user?.id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl">Welcome back, {user.name}!</h1>
            <p className="text-muted-foreground">Manage your artisan business</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="px-3 py-1">
              Verified Artisan
            </Badge>
            <Button variant="outline" onClick={onLogout}>
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">${user.earnings.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Published Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">{loading ? '...' : productStats.published}</div>
              <p className="text-xs text-muted-foreground">
                {productStats.pending} pending approval
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Monthly Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl">1,247</div>
              <p className="text-xs text-muted-foreground">
                +23% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Upload Product</CardTitle>
                  <CardDescription>
                    Add new items to your collection
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full" 
                onClick={onNavigateToUploadProduct}
              >
                Start Upload
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Package className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <CardTitle>My Products</CardTitle>
                  <CardDescription>
                    View and manage your listings
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={onNavigateToMyProducts}
              >
                View Products
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <CardTitle>Earnings</CardTitle>
                  <CardDescription>
                    Track your sales and revenue
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" disabled>
                View Analytics
              </Button>
              <p className="text-xs text-muted-foreground mt-2">
                Coming soon
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Lightbulb className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <CardTitle>AI Suggestions</CardTitle>
                  <CardDescription>
                    Get smart recommendations
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" disabled>
                Get Suggestions
              </Button>
              <p className="text-xs text-muted-foreground mt-2">
                Coming soon
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and shortcuts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button 
                size="sm" 
                variant="outline"
                onClick={onNavigateToUploadProduct}
              >
                <Upload className="w-4 h-4 mr-1" />
                Quick Upload
              </Button>
              <Button size="sm" variant="outline" disabled>
                <DollarSign className="w-4 h-4 mr-1" />
                Update Prices
              </Button>
              <Button size="sm" variant="outline" disabled>
                <TrendingUp className="w-4 h-4 mr-1" />
                View Reports
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}