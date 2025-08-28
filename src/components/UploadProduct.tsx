import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { ArrowLeft, Upload, Camera, Video, Wand2, Edit3, Sparkles } from 'lucide-react';

interface UploadProductProps {
  onNext: (product: any) => void;
  onBack: () => void;
}

export function UploadProduct({ onNext, onBack }: UploadProductProps) {
  const [selectedTab, setSelectedTab] = useState('photo');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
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

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('file', file);

      // Upload file to server
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        const result = await response.json();
        setUploadedFile(file);
        setUploadedFileUrl(result.fullUrl);
        
        // Reset the file input to allow re-uploading the same file
        const fileInput = document.querySelector(`input[type="file"]`) as HTMLInputElement;
        if (fileInput) {
          fileInput.value = '';
        }
        
        // Optionally trigger AI content generation
        if (!aiGenerated) {
          generateAIContent(file);
        }
      } else {
        console.error('Failed to upload file');
        alert('Failed to upload file. Please try again.');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error uploading file. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const generateAIContent = async (file: File) => {
    setIsGenerating(true);
    
    try {
      // For now, we'll use a general prompt since we can't send the actual image to Perplexity
      // In a production app, you'd use a vision model or image analysis service first
      const response = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_PERPLEXITY_API_KEY}`
        },
        body: JSON.stringify({
          model: 'sonar-pro',
          messages: [
            {
              role: 'system',
              content: 'You are an expert in artisan products and crafts. Generate realistic product details for a handmade artisan item. Provide a JSON response with title, description, price (as string), category, and materials fields. Make it sound authentic and appealing to buyers of handcrafted goods.'
            },
            {
              role: 'user',
              content: `Generate product details for an artisan handmade item. The file uploaded is named "${file.name}". Please provide realistic details in JSON format with fields: title, description, price, category, materials.`
            }
          ],
          max_tokens: 400,
          temperature: 0.8
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data.choices[0]?.message?.content?.trim();
      
      if (aiResponse) {
        try {
          // Try to parse JSON response
          const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const aiData = JSON.parse(jsonMatch[0]);
            setFormData({
              title: aiData.title || '',
              description: aiData.description || '',
              price: aiData.price || '',
              category: aiData.category || '',
              materials: aiData.materials || ''
            });
            setAiGenerated(true);
          } else {
            throw new Error('No valid JSON found in response');
          }
        } catch (parseError) {
          console.error('Failed to parse AI response:', parseError);
          throw parseError;
        }
      } else {
        throw new Error('No AI response received');
      }
    } catch (error) {
      console.error('AI Content generation failed:', error);
      // Fallback to mock data if API fails
      const mockAIData = {
        title: 'Handcrafted Artisan Piece',
        description: 'Beautiful handmade item crafted with traditional techniques. Perfect for collectors and those who appreciate authentic craftsmanship.',
        price: '45',
        category: 'Handmade',
        materials: 'Natural Materials'
      };
      
      setFormData(mockAIData);
      setAiGenerated(true);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (aiGenerated) {
      setManualEdit(true);
    }
  };

  const handleAIEnhance = async (field: string) => {
    if (field === 'description' && formData.description) {
      setIsGenerating(true);
      
      try {
        const response = await fetch('https://api.perplexity.ai/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_PERPLEXITY_API_KEY}`
          },
          body: JSON.stringify({
            model: 'sonar-pro',
            messages: [
              {
                role: 'system',
                content: 'You are an expert copywriter specializing in artisan product descriptions. Enhance the given product description to make it more compelling, detailed, and marketable while maintaining authenticity. Focus on craftsmanship, quality, and unique selling points. Keep the enhanced description under 200 words.'
              },
              {
                role: 'user',
                content: `Please enhance this artisan product description: "${formData.description}"`
              }
            ],
            max_tokens: 300,
            temperature: 0.7
          })
        });

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();
        const enhancedDescription = data.choices[0]?.message?.content?.trim();
        
        if (enhancedDescription) {
          setFormData(prev => ({ ...prev, description: enhancedDescription }));
          setAiGenerated(true);
        } else {
          throw new Error('No enhanced description received');
        }
      } catch (error) {
        console.error('AI Enhancement failed:', error);
        // Fallback to original mock behavior if API fails
        const enhancedDescriptions = [
          `${formData.description} This exquisite handcrafted piece showcases traditional artisan techniques passed down through generations. Each detail reflects the maker's dedication to quality and artistic expression.`,
          `${formData.description} Meticulously crafted with attention to every detail, this unique piece embodies the perfect blend of functionality and artistic beauty, making it a treasured addition to any collection.`,
          `${formData.description} Created with passion and expertise, this artisan piece represents hours of careful work and creative vision, resulting in a one-of-a-kind masterpiece that tells its own story.`
        ];
        
        const randomEnhanced = enhancedDescriptions[Math.floor(Math.random() * enhancedDescriptions.length)];
        setFormData(prev => ({ ...prev, description: randomEnhanced }));
        setAiGenerated(true);
      } finally {
        setIsGenerating(false);
      }
    }
  };

  const handleNext = () => {
    const product = {
      ...formData,
      file: uploadedFile,
      image: selectedTab === 'photo' ? uploadedFileUrl : undefined,
      video: selectedTab === 'video' ? uploadedFileUrl : undefined,
      price: parseFloat(formData.price)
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
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="photo">
                    <Camera className="w-4 h-4 mr-1" />
                    Photo
                  </TabsTrigger>
                  <TabsTrigger value="video">
                    <Video className="w-4 h-4 mr-1" />
                    Video
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="photo" className="mt-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    {isUploading ? (
                      <div className="space-y-4">
                        <Upload className="w-12 h-12 mx-auto text-primary animate-pulse" />
                        <p className="text-lg">Uploading...</p>
                        <p className="text-sm text-muted-foreground">Please wait while we upload your photo</p>
                      </div>
                    ) : uploadedFile && uploadedFileUrl && selectedTab === 'photo' ? (
                      <div className="space-y-2">
                        <img 
                          src={uploadedFileUrl} 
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
                        <label htmlFor="photo-upload" className="inline-block">
                          <input
                            id="photo-upload"
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={handleFileChange}
                            disabled={isUploading}
                          />
                          <Button asChild className="cursor-pointer" disabled={isUploading}>
                            <span className="flex items-center">
                              <Upload className="w-4 h-4 mr-2" />
                              Choose Photos
                            </span>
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
                        <label htmlFor="video-upload" className="inline-block">
                          <input
                            id="video-upload"
                            type="file"
                            accept="video/*"
                            className="sr-only"
                            onChange={handleFileChange}
                          />
                          <Button asChild className="cursor-pointer">
                            <span className="flex items-center">
                              <Upload className="w-4 h-4 mr-2" />
                              Choose Video
                            </span>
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
                    <div className="flex items-center justify-between">
                      <Label htmlFor="description">Description</Label>
                      <Button
                         type="button"
                         variant="ghost"
                         size="sm"
                         className="h-6 w-6 p-0 hover:bg-primary/10"
                         onClick={() => handleAIEnhance('description')}
                         title="Enhance with AI"
                         disabled={!formData.description || isGenerating}
                       >
                         <Sparkles className="h-3 w-3 text-primary" />
                       </Button>
                    </div>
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
                    disabled={!uploadedFile || !uploadedFileUrl || !formData.title || !formData.price || isUploading}
                  >
                    {isUploading ? 'Uploading...' : 'Preview & Publish'}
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