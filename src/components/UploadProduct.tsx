import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { ArrowLeft, Upload, Camera, Video, Mic, Wand2, Edit3 } from 'lucide-react';

interface UploadProductProps {
  onNext: (product: any) => void;
  onBack: () => void;
}

export function UploadProduct({ onNext, onBack }: UploadProductProps) {
  const [selectedTab, setSelectedTab] = useState('photo');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [aiGenerated, setAiGenerated] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    materials: ''
  });
  const [manualEdit, setManualEdit] = useState(false);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    // Simulate AI analysis after file upload
    if (!aiGenerated) {
      generateAIContent(file);
    }
  };

  const generateAIContent = async (file: File) => {
    setIsGenerating(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      const mockAIData = {
        title: 'Handcrafted Ceramic Bowl',
        description: 'Beautiful handmade ceramic bowl with intricate patterns. Perfect for serving salads, fruits, or as a decorative piece. Made with traditional pottery techniques and fired at high temperature for durability.',
        price: '45',
        category: 'Ceramics',
        materials: 'Clay, Natural Glazes'
      };
      
      setFormData(mockAIData);
      setAiGenerated(true);
      setIsGenerating(false);
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (aiGenerated && !manualEdit) {
      setManualEdit(true);
    }
  };

  const handleNext = () => {
    const product = {
      ...formData,
      image: selectedTab === 'photo' ? uploadedFile : undefined,
      video: selectedTab === 'video' ? uploadedFile : undefined,
      audioNote: selectedTab === 'audio' ? uploadedFile : undefined,
      price: parseFloat(formData.price),
      id: Date.now().toString(),
      status: 'pending' as const,
      createdAt: new Date().toISOString().split('T')[0]
    };
    onNext(product);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl">Upload Product</h1>
            <p className="text-muted-foreground">Share your creation with the world</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle>Media Upload</CardTitle>
              <CardDescription>
                Upload photos, videos, or voice notes of your product
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={selectedTab} onValueChange={setSelectedTab}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="photo">
                    <Camera className="w-4 h-4 mr-1" />
                    Photo
                  </TabsTrigger>
                  <TabsTrigger value="video">
                    <Video className="w-4 h-4 mr-1" />
                    Video
                  </TabsTrigger>
                  <TabsTrigger value="audio">
                    <Mic className="w-4 h-4 mr-1" />
                    Audio
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="photo" className="mt-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    {uploadedFile && selectedTab === 'photo' ? (
                      <div className="space-y-2">
                        <img 
                          src={URL.createObjectURL(uploadedFile)} 
                          alt="Preview" 
                          className="max-h-48 mx-auto rounded"
                        />
                        <p className="text-sm text-muted-foreground">{uploadedFile.name}</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Camera className="w-12 h-12 mx-auto text-muted-foreground" />
                        <div>
                          <p className="text-lg">Upload product photos</p>
                          <p className="text-sm text-muted-foreground">
                            Best results with good lighting and multiple angles
                          </p>
                        </div>
                        <label className="inline-block">
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => {
                              if (e.target.files?.[0]) {
                                handleFileUpload(e.target.files[0]);
                              }
                            }}
                          />
                          <Button className="cursor-pointer">
                            <Upload className="w-4 h-4 mr-2" />
                            Choose Photos
                          </Button>
                        </label>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="video" className="mt-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    {uploadedFile && selectedTab === 'video' ? (
                      <div className="space-y-2">
                        <Video className="w-12 h-12 mx-auto text-primary" />
                        <p className="text-sm text-muted-foreground">{uploadedFile.name}</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Video className="w-12 h-12 mx-auto text-muted-foreground" />
                        <div>
                          <p className="text-lg">Upload product video</p>
                          <p className="text-sm text-muted-foreground">
                            Show your product in action or creation process
                          </p>
                        </div>
                        <label className="inline-block">
                          <input
                            type="file"
                            accept="video/*"
                            className="sr-only"
                            onChange={(e) => {
                              if (e.target.files?.[0]) {
                                handleFileUpload(e.target.files[0]);
                              }
                            }}
                          />
                          <Button className="cursor-pointer">
                            <Upload className="w-4 h-4 mr-2" />
                            Choose Video
                          </Button>
                        </label>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="audio" className="mt-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    {uploadedFile && selectedTab === 'audio' ? (
                      <div className="space-y-2">
                        <Mic className="w-12 h-12 mx-auto text-primary" />
                        <p className="text-sm text-muted-foreground">{uploadedFile.name}</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Mic className="w-12 h-12 mx-auto text-muted-foreground" />
                        <div>
                          <p className="text-lg">Record voice note</p>
                          <p className="text-sm text-muted-foreground">
                            Tell the story behind your creation
                          </p>
                        </div>
                        <label className="inline-block">
                          <input
                            type="file"
                            accept="audio/*"
                            className="sr-only"
                            onChange={(e) => {
                              if (e.target.files?.[0]) {
                                handleFileUpload(e.target.files[0]);
                              }
                            }}
                          />
                          <Button className="cursor-pointer">
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Audio
                          </Button>
                        </label>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Product Details Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Product Details</CardTitle>
                  <CardDescription>
                    AI will auto-fill this information based on your upload
                  </CardDescription>
                </div>
                {aiGenerated && (
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      <Wand2 className="w-3 h-3 mr-1" />
                      AI Generated
                    </Badge>
                    {manualEdit && (
                      <Badge variant="outline">
                        <Edit3 className="w-3 h-3 mr-1" />
                        Edited
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {isGenerating ? (
                <div className="text-center py-8">
                  <Wand2 className="w-8 h-8 mx-auto text-primary animate-spin" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    AI is analyzing your upload...
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="title">Product Title</Label>
                    <Input
                      id="title"
                      placeholder="Enter product name"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your product"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Price ($)</Label>
                      <Input
                        id="price"
                        type="number"
                        placeholder="0.00"
                        value={formData.price}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Input
                        id="category"
                        placeholder="e.g., Ceramics"
                        value={formData.category}
                        onChange={(e) => handleInputChange('category', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="materials">Materials Used</Label>
                    <Input
                      id="materials"
                      placeholder="e.g., Clay, Natural Glazes"
                      value={formData.materials}
                      onChange={(e) => handleInputChange('materials', e.target.value)}
                    />
                  </div>

                  <Button 
                    className="w-full mt-6" 
                    onClick={handleNext}
                    disabled={!uploadedFile || !formData.title || !formData.price}
                  >
                    Preview & Publish
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}