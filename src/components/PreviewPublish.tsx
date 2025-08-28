import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ArrowLeft, Check, Eye, Share2, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PreviewPublishProps {
  product: any;
  onPublish: (product: any) => void;
  onBack: () => void;
}

export function PreviewPublish({ product, onPublish, onBack }: PreviewPublishProps) {
  const handlePublish = () => {
    onPublish(product);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl">Preview & Publish</h1>
            <p className="text-muted-foreground">Review how your product will appear to customers</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Product Preview */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Product Preview</CardTitle>
                  <Badge variant="outline">
                    <Eye className="w-3 h-3 mr-1" />
                    Customer View
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-white rounded-lg border p-6 space-y-4">
                  {/* Product Media */}
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    {product.image ? (
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    ) : product.video ? (
                      <video 
                        src={product.video}
                        controls
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        <ImageWithFallback 
                          src="" 
                          alt="Product placeholder"
                          className="w-32 h-32 opacity-50"
                        />
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <h2 className="text-xl">{product.title}</h2>
                      <Button variant="ghost" size="sm">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{product.category}</Badge>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">Handmade</span>
                    </div>

                    <p className="text-2xl text-primary">${product.price}</p>

                    <Separator />

                    <div>
                      <h3 className="text-sm text-muted-foreground mb-2">Description</h3>
                      <p className="text-sm leading-relaxed">{product.description}</p>
                    </div>

                    {product.materials && (
                      <div>
                        <h3 className="text-sm text-muted-foreground mb-2">Materials</h3>
                        <p className="text-sm">{product.materials}</p>
                      </div>
                    )}

                    <Separator />

                    <div className="flex gap-2">
                      <Button className="flex-1">Add to Cart</Button>
                      <Button variant="outline" size="icon">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Publishing Options */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Publication Status</CardTitle>
                <CardDescription>
                  Your product will be submitted for admin review
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Pending Admin Approval</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Live on marketplace</span>
                  </div>
                </div>

                <Separator />

                <div className="text-sm text-muted-foreground">
                  <p>Expected review time: 2-3 business days</p>
                  <p className="mt-2">You'll be notified via SMS when approved.</p>
                </div>

                <Button 
                  className="w-full" 
                  onClick={handlePublish}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Publish Product
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Visibility Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Public listing</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Search visibility</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Social sharing</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upload Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Media type:</span>
                  <span className="capitalize">
                    {product.image ? 'Photo' : product.video ? 'Video' : 'None'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category:</span>
                  <span>{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price:</span>
                  <span>${product.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant="secondary">Draft</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}