import React from 'react';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1500472141701-084e6fa44840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya3Nob3B8ZW58MXx8fHwxNzU2MTA2MTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Handcrafted with",
      subtitle: "Passion & Precision",
      description: "Discover unique, artisanal products crafted by skilled artisans. Each piece tells a story of tradition, quality, and timeless beauty.",
      cta: "Shop Collection"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1589051079002-b140a970f568?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3R0ZXJ5JTIwd29ya3Nob3AlMjBhcnRpc2FufGVufDF8fHx8MTc1NjEwNjY5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Pottery &",
      subtitle: "Ceramics Collection",
      description: "Explore our beautiful collection of handmade pottery and ceramics, each piece carefully crafted by master artisans.",
      cta: "View Pottery"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1715374033196-0ff662284a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwbWFraW5nJTIwY3JhZnRzfGVufDF8fHx8MTc1NjAyMTc5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Artisan",
      subtitle: "Jewelry & Accessories",
      description: "Discover our exquisite collection of handcrafted jewelry and accessories, made with precious metals and stones.",
      cta: "Shop Jewelry"
    }
  ];

  return (
    <section className="relative">
      <Carousel className="w-full">
        <CarouselContent>
          {slides.map((slide) => (
            <CarouselItem key={slide.id}>
              <div className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-muted/50 to-background">
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src={slide.image}
                    alt={`${slide.title} ${slide.subtitle}`}
                    className="w-full h-full object-cover opacity-20"
                  />
                </div>
                
                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                    {slide.title}
                    <span className="block text-primary">{slide.subtitle}</span>
                  </h1>
                  
                  <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                    {slide.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="px-8">
                      {slide.cta}
                    </Button>
                    <Button variant="outline" size="lg" className="px-8">
                      Learn Our Story
                    </Button>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
      
      {/* Stats Section */}
      <div className="bg-background py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">500+</h3>
              <p className="text-muted-foreground">Unique Products</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">50+</h3>
              <p className="text-muted-foreground">Master Artisans</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">15+</h3>
              <p className="text-muted-foreground">Countries</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}