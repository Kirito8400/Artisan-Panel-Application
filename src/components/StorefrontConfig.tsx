import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Plus, Edit, Trash2, Save, Upload, Eye, EyeOff } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface StorefrontCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  itemCount: number;
  color: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  category: string;
  user: {
    name: string;
  };
}

export function StorefrontConfig() {
  const [categories, setCategories] = useState<StorefrontCategory[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<StorefrontCategory | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    itemCount: 0,
    color: 'from-blue-500/20 to-indigo-500/20',
    isActive: true,
    sortOrder: 0
  });

  const colorOptions = [
    { value: 'from-amber-500/20 to-orange-500/20', label: 'Amber to Orange' },
    { value: 'from-purple-500/20 to-pink-500/20', label: 'Purple to Pink' },
    { value: 'from-emerald-500/20 to-teal-500/20', label: 'Emerald to Teal' },
    { value: 'from-brown-500/20 to-amber-600/20', label: 'Brown to Amber' },
    { value: 'from-slate-500/20 to-gray-600/20', label: 'Slate to Gray' },
    { value: 'from-blue-500/20 to-indigo-500/20', label: 'Blue to Indigo' },
    { value: 'from-red-500/20 to-pink-500/20', label: 'Red to Pink' },
    { value: 'from-green-500/20 to-emerald-500/20', label: 'Green to Emerald' }
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [categoriesRes, productsRes] = await Promise.all([
        fetch('http://localhost:5000/api/storefront/categories/admin'),
        fetch('http://localhost:5000/api/storefront/featured-products')
      ]);

      if (categoriesRes.ok) {
        const categoriesData = await categoriesRes.json();
        setCategories(categoriesData.categories || []);
      }

      if (productsRes.ok) {
        const productsData = await productsRes.json();
        setFeaturedProducts(productsData.products || []);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Failed to fetch data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    try {
      setUploadingImage(true);
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload image');
      }

      const data = await response.json();
      return data.url;
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image. Please try again.');
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = await handleImageUpload(file);
      if (imageUrl) {
        setFormData(prev => ({ ...prev, image: imageUrl }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const url = editingCategory 
        ? `http://localhost:5000/api/storefront/categories/${editingCategory.id}`
        : 'http://localhost:5000/api/storefront/categories';
      
      const method = editingCategory ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Failed to ${editingCategory ? 'update' : 'create'} category`);
      }

      await fetchData();
      resetForm();
      setIsDialogOpen(false);
      alert(`Category ${editingCategory ? 'updated' : 'created'} successfully!`);
    } catch (error) {
      console.error('Error saving category:', error);
      alert(`Failed to ${editingCategory ? 'update' : 'create'} category. Please try again.`);
    }
  };

  const handleEdit = (category: StorefrontCategory) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      image: category.image,
      itemCount: category.itemCount,
      color: category.color,
      isActive: category.isActive,
      sortOrder: category.sortOrder
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/storefront/categories/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete category');
      }

      await fetchData();
      alert('Category deleted successfully!');
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Failed to delete category. Please try again.');
    }
  };

  const toggleCategoryStatus = async (id: string, isActive: boolean) => {
    try {
      const response = await fetch(`http://localhost:5000/api/storefront/categories/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isActive: !isActive }),
      });

      if (!response.ok) {
        throw new Error('Failed to update category status');
      }

      await fetchData();
    } catch (error) {
      console.error('Error updating category status:', error);
      alert('Failed to update category status. Please try again.');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      image: '',
      itemCount: 0,
      color: 'from-blue-500/20 to-indigo-500/20',
      isActive: true,
      sortOrder: 0
    });
    setEditingCategory(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading storefront configuration...</p>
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
            <h1 className="text-3xl font-bold">Storefront Configuration</h1>
            <p className="text-muted-foreground">Manage your storefront categories and featured products</p>
          </div>
        </div>

        <Tabs defaultValue="categories" className="space-y-6">
          <TabsList>
            <TabsTrigger value="categories">Shop by Category</TabsTrigger>
            <TabsTrigger value="products">Our Collection</TabsTrigger>
          </TabsList>

          <TabsContent value="categories" className="space-y-6">
            {/* Categories Management */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Category Management</CardTitle>
                    <CardDescription>
                      Manage the categories displayed in the "Shop by Category" section
                    </CardDescription>
                  </div>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button onClick={resetForm}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Category
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>
                          {editingCategory ? 'Edit Category' : 'Add New Category'}
                        </DialogTitle>
                        <DialogDescription>
                          Configure the category details for the storefront display.
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Category Name</Label>
                            <Input
                              id="name"
                              value={formData.name}
                              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="itemCount">Item Count</Label>
                            <Input
                              id="itemCount"
                              type="number"
                              value={formData.itemCount}
                              onChange={(e) => setFormData(prev => ({ ...prev, itemCount: parseInt(e.target.value) || 0 }))}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="color">Color Theme</Label>
                          <Select value={formData.color} onValueChange={(value) => setFormData(prev => ({ ...prev, color: value }))}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {colorOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="image">Category Image</Label>
                          <div className="flex items-center gap-4">
                            <Input
                              id="image"
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              disabled={uploadingImage}
                            />
                            {uploadingImage && <span className="text-sm text-muted-foreground">Uploading...</span>}
                          </div>
                          {formData.image && (
                            <div className="mt-2">
                              <img src={formData.image} alt="Preview" className="w-32 h-32 object-cover rounded" />
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="isActive"
                              checked={formData.isActive}
                              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
                            />
                            <Label htmlFor="isActive">Active</Label>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="sortOrder">Sort Order</Label>
                            <Input
                              id="sortOrder"
                              type="number"
                              value={formData.sortOrder}
                              onChange={(e) => setFormData(prev => ({ ...prev, sortOrder: parseInt(e.target.value) || 0 }))}
                            />
                          </div>
                        </div>

                        <DialogFooter>
                          <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit" disabled={uploadingImage}>
                            <Save className="w-4 h-4 mr-2" />
                            {editingCategory ? 'Update' : 'Create'} Category
                          </Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categories.map((category) => (
                    <Card key={category.id} className="relative">
                      <div className="absolute top-2 right-2 z-10 flex gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0 bg-white/90"
                          onClick={() => toggleCategoryStatus(category.id, category.isActive)}
                        >
                          {category.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0 bg-white/90"
                          onClick={() => handleEdit(category)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0 bg-white/90 text-red-600 hover:text-red-700"
                          onClick={() => handleDelete(category.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="relative h-32 overflow-hidden rounded-t-lg">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${category.color}`} />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{category.name}</h3>
                          <Badge variant={category.isActive ? 'default' : 'secondary'}>
                            {category.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                          {category.description}
                        </p>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{category.itemCount} items</span>
                          <span>Order: {category.sortOrder}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            {/* Featured Products */}
            <Card>
              <CardHeader>
                <CardTitle>Featured Products - "Our Collection"</CardTitle>
                <CardDescription>
                  These are the approved products that will be displayed in the "Our Collection" section
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {featuredProducts.map((product) => (
                    <Card key={product.id}>
                      <div className="aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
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
                      <CardContent className="p-4">
                        <h3 className="font-semibold text-sm mb-1 line-clamp-1">{product.name}</h3>
                        <p className="text-xs text-muted-foreground mb-2">{product.user.name}</p>
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-sm">${product.price}</span>
                          <Badge variant="outline" className="text-xs">{product.category}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                {featuredProducts.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No featured products available. Approve some products to see them here.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}